// Purpose: Demo-labelled auth endpoints. Seeded accounts are demo seed, never claimed as real users.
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
    private static object IssueSession(IVerbalyxStore store, UserAccount user, ProgressService progress)
    {
        var session = new Session { Token = Guid.NewGuid().ToString("n"), UserId = user.Id, ExpiresUtc = DateTimeOffset.UtcNow.AddDays(7) };
        store.Sessions.Add(session);
        store.AuditLog(user.Id, "auth.login", "user", user.Id, "demo auth session issued");
        return new { token = session.Token, expiresUtc = session.ExpiresUtc, authMode = "demo", demoAuthNote = DemoAuthNote, user = PublicUser(user, progress) };
    }

    public static void Map(RouteGroupBuilder api)
    {
        api.MapPost("/auth/register", (RegisterRequest req, IVerbalyxStore store, ProgressService progress) =>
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
                return Results.Created($"/api/v1/users/{user.Id}", IssueSession(store, user, progress));
            }
        }).WithTags("Auth");
        api.MapPost("/auth/login", (LoginRequest req, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = store.Users.FirstOrDefault(u => u.Email.Equals((req.Email ?? "").Trim(), StringComparison.OrdinalIgnoreCase));
                if (user is null || !PasswordHasher.Verify(user.Salt, user.PasswordHash, req.Password ?? ""))
                    return Problem(401, "Invalid email or password");
                return Results.Ok(IssueSession(store, user, progress));
            }
        }).WithTags("Auth");
        api.MapPost("/auth/demo", (IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var demo = store.Users.First(u => u.Id == "demo-learner");
                return Results.Ok(IssueSession(store, demo, progress));
            }
        }).WithTags("Auth");
        api.MapPost("/auth/refresh", (RefreshRequest req, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var session = store.Sessions.FirstOrDefault(s => s.Token == req.Token);
                if (session is null) return Problem(401, "Session not found");
                session.ExpiresUtc = DateTimeOffset.UtcNow.AddDays(7);
                var user = store.Users.First(u => u.Id == session.UserId);
                return Results.Ok(new { token = session.Token, expiresUtc = session.ExpiresUtc, user = PublicUser(user, progress) });
            }
        }).WithTags("Auth");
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
                store.AuditLog(user.Id, "auth.change-password", "user", user.Id);
                return Results.Ok(new { changed = true });
            }
        }).WithTags("Auth");
        api.MapPost("/auth/forgot-password", (ForgotPasswordRequest req, IVerbalyxStore store) =>
        {
            var errors = Validators.Email(req.Email);
            if (errors.Count > 0) return ValidationProblem(errors);
            // Demo auth: no email is sent; response is identical whether or not the account exists.
            return Results.Ok(new { accepted = true, note = "Demo auth: no email sent. Use the demo account or register." });
        }).WithTags("Auth");
        api.MapPost("/auth/reset-password", (ResetPasswordRequest req, IVerbalyxStore store) =>
            Problem(501, "Password reset email is not wired in demo auth", "Register a new demo account or use POST /auth/demo.")).WithTags("Auth");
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
