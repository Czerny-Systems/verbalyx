// Purpose: Realtime duel hub (SignalR) at /hubs/duels. Clients join a duel room, answer rounds
// and receive server-authoritative state broadcasts. Answer rules are DuelAnswerService, the
// exact engine behind POST /api/v1/duels/{id}/answer, so REST and realtime play cannot drift.
// Client contract: docs/realtime-duels.md.
// Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
// ===== Imports =====
using Microsoft.AspNetCore.SignalR;
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Endpoints;
using Verbalyx.Api.Services;
namespace Verbalyx.Api.Hubs;

// ===== Core Logic =====
public sealed class DuelHub(IVerbalyxStore store, DuelService duels, ProgressService progress) : Hub
{
    // ===== Constants =====
    public const string Route = "/hubs/duels";
    // Server -> client event names (stable contract, see docs/realtime-duels.md).
    public const string DuelStateEvent = "DuelState";
    public const string PlayerJoinedEvent = "PlayerJoined";
    public const string PlayerLeftEvent = "PlayerLeft";

    private static string Room(string duelId) => $"duel:{duelId}";

    // Demo auth, same rules as REST: session token via ?access_token= (SignalR convention),
    // X-User-Id header for non-browser clients, seeded demo learner as the labelled fallback.
    private UserAccount CurrentUser()
    {
        var http = Context.GetHttpContext();
        var token = http?.Request.Query["access_token"].FirstOrDefault()
            ?? http?.Request.Headers.Authorization.FirstOrDefault()?.Replace("Bearer ", "", StringComparison.OrdinalIgnoreCase);
        return EndpointHelpers.CurrentUserFromToken(store, token, http?.Request.Headers["X-User-Id"].FirstOrDefault());
    }

    private Duel RequireDuel(string duelId) =>
        store.Duels.FirstOrDefault(d => d.Id == duelId) ?? throw new HubException("Duel not found");

    // Join the duel room; caller immediately receives the current DuelState, the room is told
    // who joined. Returns the same state payload for clients that prefer the invoke result.
    public async Task<object> JoinDuel(string duelId)
    {
        object state;
        string userId;
        lock (store.Gate)
        {
            userId = CurrentUser().Id;
            state = DuelAnswerService.View(store, RequireDuel(duelId));
        }
        await Groups.AddToGroupAsync(Context.ConnectionId, Room(duelId));
        await Clients.Caller.SendAsync(DuelStateEvent, state);
        await Clients.OthersInGroup(Room(duelId)).SendAsync(PlayerJoinedEvent, new { duelId, userId });
        return state;
    }

    public async Task LeaveDuel(string duelId)
    {
        string userId;
        lock (store.Gate) userId = CurrentUser().Id;
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, Room(duelId));
        await Clients.OthersInGroup(Room(duelId)).SendAsync(PlayerLeftEvent, new { duelId, userId });
    }

    // Current state without joining (spectator refresh / reconnect resync).
    public object GetState(string duelId)
    {
        lock (store.Gate) return DuelAnswerService.View(store, RequireDuel(duelId));
    }

    // Answer the current round. Broadcasts the fresh DuelState to the whole room (including the
    // caller) and returns the full answer payload (correct, correctAnswer, cpuCorrect, finished,
    // xpAwarded, duel) identical to the REST answer response. Pass a stable idempotencyKey per
    // round attempt so a retried invoke after a dropped connection cannot double-score.
    public async Task<object> Answer(string duelId, string given, string? playerId = null, string? idempotencyKey = null)
    {
        object payload;
        object state;
        lock (store.Gate)
        {
            var user = CurrentUser();
            var (_, result, error) = DuelAnswerService.Answer(
                store, duels, progress, user, duelId, given, playerId, idempotencyKey);
            if (error is not null) throw new HubException(error);
            payload = result!;
            state = DuelAnswerService.View(store, RequireDuel(duelId));
        }
        store.Persist();
        await Clients.Group(Room(duelId)).SendAsync(DuelStateEvent, state);
        return payload;
    }
}
