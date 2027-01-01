// Purpose: Demo-labelled auth endpoints. Seeded accounts are demo seed, never claimed as real users.
// Hardening: PBKDF2 password hashing, 256-bit session tokens with enforced expiry (expired
// sessions cannot be refreshed back to life), stricter rate limit on credential endpoints, and a
// real single-use password-reset token flow. No email provider is wired, so the reset token is
// returned in the response only in demo mode, explicitly labelled demoResetToken; against
// PostgreSQL it is never exposed and delivery stays a deployment integration (docs/deployment.md).
using Microsoft.Extensions.Options;
using Verbalyx.Api.Configuration;
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Dtos;
using Verbalyx.Api.Services;
using Verbalyx.Api.Validation;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class AuthEndpoints
{
    private static object IssueSession(IVerbalyxStore store, UserAccount user, ProgressService progress, ApiOptions options)
    {
        // Prune expired sessions opportunistically so the store cannot grow without bound.
        store.Sessions.RemoveAll(s => s.ExpiresUtc <= DateTimeOffset.UtcNow);
        var session = new Session { Token = TokenGenerator.NewToken(), UserId = user.Id, ExpiresUtc = DateTimeOffset.UtcNow.AddDays(Math.Max(1, options.SessionLifetimeDays)) };
        store.Sessions.Add(session);
        store.AuditLog(user.Id, "auth.login", "user", user.Id, "demo auth session issued");
        return new { token = session.Token, expiresUtc = session.ExpiresUtc, authMode = "demo", demoAuthNote = DemoAuthNote, user = PublicUser(user, progress) };
    }

    public static void Map(RouteGroupBuilder api)
    {
        api.MapPost("/auth/register", (RegisterRequest req, IVerbalyxStore store, ProgressService progress, IOptions<ApiOptions> options) =>
        {
            var errors = Validators.Email(req.Email).Concat(Validators.Password(req.Password))
                .Concat(Validators.Required(req.DisplayName, "displayName", 80)).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                if (store.Users.Any(u => u.Email.Equals(req.Email.Trim(), StringComparison.OrdinalIgnoreCase)))
                    return Problem(409, "Email already registered");
                var user = new UserAccount { Email = req.Email.Trim().ToLowerInvariant(), DisplayName = req.DisplayName.Trim(), NativeLanguage = req.NativeLanguage ?? "en", IsDemoSeed = false };
                (user.Salt, user.PasswordHash) = PasswordHasher.Hash(req.Password);
                store.Users.Add(user);
                store.AuditLog(user.Id, "auth.register", "user", user.Id);
                return Results.Created($"/api/v1/users/{user.Id}", IssueSession(store, user, progress, options.Value));
            }
        }).WithTags("Auth").RequireRateLimiting("auth");
        api.MapPost("/auth/login", (LoginRequest req, IVerbalyxStore store, ProgressService progress, IOptions<ApiOptions> options) =>
        {
            lock (store.Gate)
            {
                var user = store.Users.FirstOrDefault(u => u.Email.Equals((req.Email ?? "").Trim(), StringComparison.OrdinalIgnoreCase));
                if (user is null || !PasswordHasher.Verify(user.Salt, user.PasswordHash, req.Password ?? ""))
                    return Problem(401, "Invalid email or password");
                return Results.Ok(IssueSession(store, user, progress, options.Value));
            }
        }).WithTags("Auth").RequireRateLimiting("auth");
        api.MapPost("/auth/demo", (IVerbalyxStore store, ProgressService progress, IOptions<ApiOptions> options) =>
        {
            lock (store.Gate)
            {
                var demo = store.Users.First(u => u.Id == "demo-learner");
                return Results.Ok(IssueSession(store, demo, progress, options.Value));
            }
        }).WithTags("Auth").RequireRateLimiting("auth");
        api.MapPost("/auth/refresh", (RefreshRequest req, IVerbalyxStore store, ProgressService progress, IOptions<ApiOptions> options) =>
        {
            lock (store.Gate)
            {
                var session = store.Sessions.FirstOrDefault(s => s.Token == req.Token);
                if (session is null) return Problem(401, "Session not found");
                if (session.ExpiresUtc <= DateTimeOffset.UtcNow)
                {
                    // An expired session is dead: refreshing must never resurrect it.
                    store.Sessions.Remove(session);
                    return Problem(401, "Session expired; sign in again");
                }
                session.ExpiresUtc = DateTimeOffset.UtcNow.AddDays(Math.Max(1, options.Value.SessionLifetimeDays));
                var user = store.Users.First(u => u.Id == session.UserId);
                return Results.Ok(new { token = session.Token, expiresUtc = session.ExpiresUtc, user = PublicUser(user, progress) });
            }
        }).WithTags("Auth").RequireRateLimiting("auth");
        api.MapPost("/auth/logout", (HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var auth = http.Request.Headers.Authorization.FirstOrDefault() ?? "";
                var token = auth.StartsWith("Bearer ") ? auth[7..].Trim() : "";
                var removed = store.Sessions.RemoveAll(s => s.Token == token);
                return Results.Ok(new { loggedOut = removed > 0 });
            }
        }).WithTags("Auth");
        api.MapGet("/auth/me", (HttpContext http, IVerbalyxStore store, ProgressService progress) =>
            Results.Ok(PublicUser(CurrentUser(http, store), progress))).WithTags("Auth");
        api.MapPatch("/auth/me", (UpdateProfileRequest req, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                if (!string.IsNullOrWhiteSpace(req.DisplayName)) user.DisplayName = req.DisplayName.Trim();
                if (!string.IsNullOrWhiteSpace(req.NativeLanguage)) user.NativeLanguage = req.NativeLanguage;
                if (req.Goal is not null) user.Goal = req.Goal;
                store.AuditLog(user.Id, "profile.update", "user", user.Id);
                return Results.Ok(PublicUser(user, progress));
            }
        }).WithTags("Auth");
        api.MapPost("/auth/change-password", (ChangePasswordRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.Password(req.NewPassword);
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                if (!PasswordHasher.Verify(user.Salt, user.PasswordHash, req.CurrentPassword ?? ""))
                    return Problem(401, "Current password is incorrect");
                (user.Salt, user.PasswordHash) = PasswordHasher.Hash(req.NewPassword);
                var auth = http.Request.Headers.Authorization.FirstOrDefault() ?? "";
                var currentToken = auth.StartsWith("Bearer ") ? auth[7..].Trim() : "";
                var revoked = store.Sessions.RemoveAll(s => s.UserId == user.Id && s.Token != currentToken);
                store.AuditLog(user.Id, "auth.change-password", "user", user.Id, $"revoked {revoked} other session(s)");
                return Results.Ok(new { changed = true, otherSessionsRevoked = revoked });
            }
        }).WithTags("Auth").RequireRateLimiting("auth");
        api.MapPost("/auth/forgot-password", (ForgotPasswordRequest req, IVerbalyxStore store, IOptions<ApiOptions> options) =>
        {
            var errors = Validators.Email(req.Email);
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = store.Users.FirstOrDefault(u => u.Email.Equals(req.Email.Trim(), StringComparison.OrdinalIgnoreCase));
                string? demoToken = null;
                if (user is not null)
                {
                    // Invalidate any outstanding tokens, then issue a fresh single-use one.
                    store.PasswordResetTokens.RemoveAll(x => x.UserId == user.Id && x.UsedUtc is null);
                    var token = TokenGenerator.NewToken();
                    store.PasswordResetTokens.Add(new PasswordResetToken
                    {
                        TokenHash = TokenGenerator.HashToken(token), UserId = user.Id,
                        ExpiresUtc = DateTimeOffset.UtcNow.AddMinutes(Math.Max(1, options.Value.PasswordResetTokenMinutes)),
                    });
                    store.AuditLog(user.Id, "auth.forgot-password", "user", user.Id, "reset token issued");
                    // No email provider is wired. The token leaves the server in the response only
                    // in demo mode, labelled as such; never against a real (PostgreSQL) user base
                    // unless an operator explicitly enables ExposeDemoResetToken.
                    if (store.IsDemo || options.Value.ExposeDemoResetToken) demoToken = token;
                }
                // Identical acceptance whether or not the account exists (no account enumeration);
                // demoResetToken is present only in demo mode and only for a real account.
                return Results.Ok(new
                {
                    accepted = true,
                    emailSent = false,
                    note = demoToken is not null
                        ? "Demo mode: no email provider is wired, so the reset token is returned here as demoResetToken. It expires soon and works once."
                        : "If the account exists, a reset token has been issued. No email provider is wired in this build, so no email was sent.",
                    demoResetToken = demoToken,
                    expiresInMinutes = Math.Max(1, options.Value.PasswordResetTokenMinutes),
                });
            }
        }).WithTags("Auth").RequireRateLimiting("auth");
        api.MapPost("/auth/reset-password", (ResetPasswordRequest req, IVerbalyxStore store) =>
        {
            var errors = Validators.Email(req.Email).Concat(Validators.Password(req.NewPassword)).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = store.Users.FirstOrDefault(u => u.Email.Equals(req.Email.Trim(), StringComparison.OrdinalIgnoreCase));
                var hash = TokenGenerator.HashToken(req.Code ?? "");
                var token = user is null ? null : store.PasswordResetTokens.FirstOrDefault(x =>
                    x.UserId == user.Id && x.TokenHash == hash && x.UsedUtc is null && x.ExpiresUtc > DateTimeOffset.UtcNow);
                if (user is null || token is null) return Problem(401, "Reset token is invalid or expired");
                token.UsedUtc = DateTimeOffset.UtcNow;
                (user.Salt, user.PasswordHash) = PasswordHasher.Hash(req.NewPassword);
                var revoked = store.Sessions.RemoveAll(s => s.UserId == user.Id);
                store.AuditLog(user.Id, "auth.reset-password", "user", user.Id, $"revoked {revoked} session(s)");
                return Results.Ok(new { reset = true, sessionsRevoked = revoked, note = "Sign in with the new password." });
            }
        }).WithTags("Auth").RequireRateLimiting("auth");
        api.MapGet("/auth/sessions", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.Sessions.Where(s => s.UserId == user.Id)
                .Select(s => new { s.CreatedUtc, s.ExpiresUtc, active = s.ExpiresUtc > DateTimeOffset.UtcNow }).ToArray());
        }).WithTags("Auth");
        api.MapDelete("/auth/sessions", (HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var removed = store.Sessions.RemoveAll(s => s.UserId == user.Id);
                return Results.Ok(new { revoked = removed });
            }
        }).WithTags("Auth");
        api.MapGet("/users/{id}", (string id, IVerbalyxStore store, ProgressService progress) =>
        {
            var user = store.Users.FirstOrDefault(u => u.Id == id);
            return user is null ? NotFound("User") : Results.Ok(PublicUser(user, progress));
        }).WithTags("Auth");
        api.MapGet("/users/{id}/stats", (string id, IVerbalyxStore store, AnalyticsService analytics) =>
        {
            var user = store.Users.FirstOrDefault(u => u.Id == id);
            return user is null ? NotFound("User") : Results.Ok(analytics.Overview(user));
        }).WithTags("Auth");
    }
}
