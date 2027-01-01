// Purpose: Shared endpoint helpers: current-user resolution (demo auth labelled), problem details, paging, idempotency.
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Dtos;
using Verbalyx.Api.Validation;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class EndpointHelpers
{
    public const string DemoAuthNote = "Demo auth: seeded demo accounts are labelled demo seed and are not real users. Production uses a real identity provider.";

    public static UserAccount CurrentUser(HttpContext http, IVerbalyxStore store)
    {
        var auth = http.Request.Headers.Authorization.FirstOrDefault();
        if (auth is not null && auth.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
        {
            var token = auth["Bearer ".Length..].Trim();
            var session = store.Sessions.FirstOrDefault(s => s.Token == token && s.ExpiresUtc > DateTimeOffset.UtcNow);
            if (session is not null)
            {
                var bySession = store.Users.FirstOrDefault(u => u.Id == session.UserId);
                if (bySession is not null) return bySession;
            }
        }
        var headerId = http.Request.Headers["X-User-Id"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(headerId))
        {
            var byHeader = store.Users.FirstOrDefault(u => u.Id == headerId);
            if (byHeader is not null) return byHeader;
        }
        // Demo mode default so the seeded demo experience works without sign-in; labelled in /meta.
        return store.Users.First(u => u.Id == "demo-learner");
    }

    // Same resolution rules as CurrentUser, from raw credentials: SignalR clients pass the
    // session token as the access_token query value (browsers cannot set hub headers).
    public static UserAccount CurrentUserFromToken(IVerbalyxStore store, string? token, string? headerUserId)
    {
        if (!string.IsNullOrWhiteSpace(token))
        {
            var session = store.Sessions.FirstOrDefault(s => s.Token == token && s.ExpiresUtc > DateTimeOffset.UtcNow);
            if (session is not null && store.Users.FirstOrDefault(u => u.Id == session.UserId) is { } bySession)
                return bySession;
        }
        if (!string.IsNullOrWhiteSpace(headerUserId) &&
            store.Users.FirstOrDefault(u => u.Id == headerUserId) is { } byHeader)
            return byHeader;
        return store.Users.First(u => u.Id == "demo-learner");
    }

    public static bool IsAdmin(HttpContext http, IVerbalyxStore store) => CurrentUser(http, store).Role == "admin";

    public static IResult Problem(int status, string title, string? detail = null, List<string>? errors = null) =>
        Results.Problem(title: title, detail: detail, statusCode: status,
            extensions: errors is null ? null : new Dictionary<string, object?> { ["errors"] = errors });

    public static IResult ValidationProblem(List<string> errors) => Problem(400, "Validation failed", string.Join("; ", errors), errors);
    public static IResult NotFound(string what) => Problem(404, $"{what} not found");
    public static IResult Forbidden() => Problem(403, "Admin role required");

    public static PagedResult<T> Page<T>(IEnumerable<T> source, int? page, int? pageSize)
    {
        var (p, size) = Validators.Paging(page, pageSize);
        var all = source.ToArray();
        return new PagedResult<T>(all.Skip((p - 1) * size).Take(size).ToArray(), all.Length, p, size);
    }

    // Returns existing entity id when this idempotency key was already processed for the scope.
    public static string? IdempotentReplay(HttpContext http, IVerbalyxStore store, string scope)
    {
        var key = http.Request.Headers["Idempotency-Key"].FirstOrDefault();
        if (string.IsNullOrWhiteSpace(key)) return null;
        return store.Idempotency.GetValueOrDefault($"{scope}:{key}");
    }
    public static void RememberIdempotent(HttpContext http, IVerbalyxStore store, string scope, string entityId)
    {
        var key = http.Request.Headers["Idempotency-Key"].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(key)) store.Idempotency[$"{scope}:{key}"] = entityId;
    }

    public static object PublicUser(UserAccount u, Services.ProgressService progress) => new
    {
        u.Id, u.Email, u.DisplayName, u.Role, isDemoSeed = u.IsDemoSeed, u.Xp, u.Gems, u.StreakDays,
        u.StreakFreezes, u.NativeLanguage, u.Goal, level = progress.LevelFor(u.Xp), league = progress.LeagueFor(u.Xp),
        authMode = "demo", demoAuthNote = DemoAuthNote,
    };
    public static object PublicExercise(Exercise e, bool revealAnswer = false) => new
    {
        e.Id, e.LessonId, e.Kind, e.Prompt, e.Choices, e.Points,
        correctAnswer = revealAnswer ? e.CorrectAnswer : null,
        explanation = revealAnswer ? e.Explanation : null,
    };
}
