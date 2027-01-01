// Purpose: Single server-authoritative duel-answer engine shared by the REST endpoint
// (POST /api/v1/duels/{id}/answer) and the SignalR hub (/hubs/duels), so realtime and REST
// play can never drift into two rule sets. Callers hold store.Gate.
// Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
// ===== Imports =====
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Validation;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Services;

// ===== Core Logic =====
public static class DuelAnswerService
{
    // Public duel shape returned by REST and broadcast by the hub. The correct answer is never
    // included for the current exercise (PublicExercise withholds it until answered).
    public static object View(IVerbalyxStore store, Duel duel)
    {
        var current = duel.Status == "active" && duel.RoundIndex < duel.ExerciseIds.Length
            ? store.Exercises.FirstOrDefault(e => e.Id == duel.ExerciseIds[duel.RoundIndex]) : null;
        return new
        {
            duel.Id, duel.Mode, duel.LanguageCode, duel.PlayerOneId, duel.PlayerTwoId, duel.PlayerTwoName,
            duel.CpuSkill, duel.RoundIndex, totalRounds = duel.ExerciseIds.Length,
            duel.PlayerOneScore, duel.PlayerTwoScore, duel.Status, duel.WinnerId, duel.ChampionshipId, duel.CreatedUtc,
            currentExercise = current is null ? null : PublicExercise(current),
            turn = duel.Mode == "pass-and-play" ? (duel.RoundIndex % 2 == 0 ? duel.PlayerOneId : duel.PlayerTwoId) : duel.PlayerOneId,
        };
    }

    // Answers the current round. Returns an HTTP-style status plus the exact payload the REST
    // endpoint has always returned; the hub returns/broadcasts the same payload.
    public static (int Status, object? Payload, string? ErrorTitle) Answer(
        IVerbalyxStore store, DuelService duels, ProgressService progress,
        UserAccount user, string duelId, string? given, string? playerId, string? idempotencyKey)
    {
        var duel = store.Duels.FirstOrDefault(d => d.Id == duelId);
        if (duel is null) return (404, null, "Duel not found");
        if (duel.Status != "active") return (409, null, "Duel is not active");
        if (!string.IsNullOrWhiteSpace(idempotencyKey) && duel.AnsweredKeys.Contains($"idem:{idempotencyKey}"))
            return (200, new { duel = View(store, duel), idempotentReplay = true }, null);
        if (duel.RoundIndex >= duel.ExerciseIds.Length)
            return (409, null, "Duel has no rounds left");

        var exercise = store.Exercises.First(e => e.Id == duel.ExerciseIds[duel.RoundIndex]);
        var correct = Validators.AnswersMatch(given ?? "", exercise.CorrectAnswer);
        bool? cpuCorrect = null;
        if (duel.Mode == "pass-and-play")
        {
            // Alternating turns on the same device; player two is a local guest label, not an account.
            if (duel.RoundIndex % 2 == 0) { if (correct) duel.PlayerOneScore += exercise.Points; }
            else { if (correct) duel.PlayerTwoScore += exercise.Points; }
        }
        else
        {
            if (correct) duel.PlayerOneScore += exercise.Points;
            cpuCorrect = duels.CpuAnswersCorrectly(duel.Id, duel.RoundIndex, duel.CpuSkill);
            if (cpuCorrect.Value) duel.PlayerTwoScore += exercise.Points;
        }
        if (!string.IsNullOrWhiteSpace(idempotencyKey)) duel.AnsweredKeys.Add($"idem:{idempotencyKey}");
        duel.AnsweredKeys.Add($"{duel.RoundIndex}:{playerId ?? user.Id}");
        duel.RoundIndex++;
        var finished = duel.RoundIndex >= duel.ExerciseIds.Length;
        int? xpAwarded = null;
        if (finished)
        {
            duel.Status = "finished";
            duel.WinnerId = duels.Winner(duel);
            xpAwarded = duels.DuelXp(duel.WinnerId == user.Id, duel.WinnerId is null);
            progress.AwardXp(user, xpAwarded.Value, $"duel:{duel.Id}");
            if (duel.WinnerId == user.Id) progress.BumpQuest(user, "weekly-duel", 1);
            store.AuditLog(user.Id, "duel.finish", "duel", duel.Id, duel.WinnerId ?? "draw");
        }
        return (200, new
        {
            correct, correctAnswer = exercise.CorrectAnswer, cpuCorrect, finished, xpAwarded,
            duel = View(store, duel), idempotentReplay = false,
        }, null);
    }
}
