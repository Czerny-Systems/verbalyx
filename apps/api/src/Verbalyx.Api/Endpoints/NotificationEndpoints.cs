// Purpose: Notification endpoints under /api/v1/notifications: template catalog,
// schedule planner, preferences, Web Push subscription store (honest about VAPID
// delivery configuration) and the in-app inbox. Copy and rules mirror the web
// engine in apps/web/src/engine/nudges.ts; see docs/notifications-and-icon-mood.md.
using System.Text.RegularExpressions;
using Verbalyx.Api.Data;
using Verbalyx.Api.Services;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class NotificationEndpoints
{
    public static void Map(RouteGroupBuilder api)
    {
        // ---- Catalog and delivery status ----
        api.MapGet("/notifications/templates", (NotificationService notifications, string? trigger) =>
        {
            if (trigger is not null && !NotificationConstants.Triggers.Contains(trigger))
                return ValidationProblem([$"Unknown trigger '{trigger}'."]);
            return Results.Ok(new
            {
                triggers = NotificationConstants.Triggers,
                templates = notifications.Templates(trigger),
                tone = "Playful and warm, never abusive guilt.",
            });
        }).WithTags("Notifications");

        api.MapGet("/notifications/status", (NotificationService notifications) => Results.Ok(new
        {
            deliveryStatus = notifications.DeliveryStatus,
            vapidPublicKey = notifications.PublicVapidKey,
            note = notifications.DeliveryNote,
        })).WithTags("Notifications");

        // ---- Planner ----
        api.MapPost("/notifications/plan",
            (NotificationPlanRequest req, HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
            {
                var errors = ValidateState(req.State)
                    .Concat(req.Preferences is null ? [] : ValidatePreferences(req.Preferences))
                    .ToList();
                if (req.HorizonDays is < 1 or > 31) errors.Add("horizonDays must be between 1 and 31.");
                if (req.TimezoneOffsetMinutes is < -840 or > 840) errors.Add("timezoneOffsetMinutes must be between -840 and 840.");
                if (errors.Count > 0) return ValidationProblem(errors);
                var user = CurrentUser(http, store);
                req.State.Name ??= user.DisplayName;
                return Results.Ok(notifications.Plan(user.Id, req));
            }).WithTags("Notifications");

        // ---- Preferences ----
        api.MapGet("/notifications/preferences",
            (HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
                Results.Ok(notifications.PreferencesFor(CurrentUser(http, store).Id)))
            .WithTags("Notifications");

        api.MapPut("/notifications/preferences",
            (NotificationPreferences req, HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
            {
                var errors = ValidatePreferences(req);
                if (errors.Count > 0) return ValidationProblem(errors);
                var user = CurrentUser(http, store);
                var saved = notifications.SavePreferences(user.Id, req);
                lock (store.Gate)
                    store.AuditLog(user.Id, "notifications.preferences", "user", user.Id,
                        $"optedIn={saved.OptedIn}");
                return Results.Ok(saved);
            }).WithTags("Notifications");

        // ---- Web Push subscriptions ----
        // Storing a subscription is real; delivering to it needs VAPID keys in the
        // environment, and the response says so instead of pretending otherwise.
        api.MapPost("/notifications/subscriptions",
            (PushSubscriptionRequest req, HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
            {
                var errors = new List<string>();
                if (!Uri.TryCreate(req.Endpoint, UriKind.Absolute, out var endpoint)
                    || endpoint.Scheme != Uri.UriSchemeHttps)
                    errors.Add("endpoint must be an absolute https URL (the push service endpoint).");
                if (string.IsNullOrWhiteSpace(req.Keys?.P256dh)) errors.Add("keys.p256dh is required.");
                if (string.IsNullOrWhiteSpace(req.Keys?.Auth)) errors.Add("keys.auth is required.");
                if (errors.Count > 0) return ValidationProblem(errors);
                var user = CurrentUser(http, store);
                var created = notifications.SaveSubscription(user.Id, req);
                lock (store.Gate)
                    store.AuditLog(user.Id, "notifications.subscribe", "push-subscription", user.Id,
                        notifications.DeliveryStatus);
                var payload = new
                {
                    stored = true,
                    created,
                    deliveryStatus = notifications.DeliveryStatus,
                    note = notifications.DeliveryNote,
                };
                return created
                    ? Results.Created("/api/v1/notifications/subscriptions", payload)
                    : Results.Ok(payload);
            }).WithTags("Notifications");

        api.MapGet("/notifications/subscriptions",
            (HttpContext http, IVerbalyxStore store, NotificationService notifications) => Results.Ok(new
            {
                subscriptions = notifications.SubscriptionsFor(CurrentUser(http, store).Id),
                deliveryStatus = notifications.DeliveryStatus,
                note = notifications.DeliveryNote,
            })).WithTags("Notifications");

        api.MapDelete("/notifications/subscriptions",
            (string endpoint, HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
            {
                var removed = notifications.RemoveSubscription(CurrentUser(http, store).Id, endpoint);
                return removed ? Results.NoContent() : NotFound("Push subscription");
            }).WithTags("Notifications");

        // ---- In-app inbox ----
        api.MapGet("/notifications/inbox",
            (HttpContext http, IVerbalyxStore store, NotificationService notifications, bool? unreadOnly) =>
            {
                var items = notifications.InboxFor(CurrentUser(http, store).Id, unreadOnly ?? false);
                return Results.Ok(new
                {
                    items,
                    unread = items.Count(i => i.ReadUtc is null),
                });
            }).WithTags("Notifications");

        api.MapPost("/notifications/inbox",
            (InboxCreateRequest req, HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
            {
                var errors = ValidateState(req.State);
                var trigger = req.Trigger
                    ?? NotificationService.CandidateTriggers(req.State).FirstOrDefault();
                if (trigger is null)
                    errors.Add("No nudge trigger fits this learner state; pass trigger explicitly to force one.");
                else if (!NotificationConstants.Triggers.Contains(trigger))
                    errors.Add($"Unknown trigger '{trigger}'.");
                if (errors.Count > 0) return ValidationProblem(errors);
                var user = CurrentUser(http, store);
                req.State.Name ??= user.DisplayName;
                var item = notifications.AddToInbox(user.Id, trigger!, req.State);
                return Results.Created($"/api/v1/notifications/inbox/{item.Id}", item);
            }).WithTags("Notifications");

        api.MapPost("/notifications/inbox/{id}/read",
            (string id, HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
            {
                var item = notifications.MarkRead(CurrentUser(http, store).Id, id);
                return item is null ? NotFound("Inbox item") : Results.Ok(item);
            }).WithTags("Notifications");

        api.MapPost("/notifications/inbox/read-all",
            (HttpContext http, IVerbalyxStore store, NotificationService notifications) =>
                Results.Ok(new { markedRead = notifications.MarkAllRead(CurrentUser(http, store).Id) }))
            .WithTags("Notifications");
    }

    // ---- Validation --------------------------------------------------------

    private static readonly Regex TimePattern = new("^([01]\\d|2[0-3]):([0-5]\\d)$");

    private static List<string> ValidatePreferences(NotificationPreferences prefs)
    {
        var errors = new List<string>();
        if (!TimePattern.IsMatch(prefs.QuietStart ?? "")) errors.Add("quietStart must be HH:MM (24-hour).");
        if (!TimePattern.IsMatch(prefs.QuietEnd ?? "")) errors.Add("quietEnd must be HH:MM (24-hour).");
        if (!TimePattern.IsMatch(prefs.PreferredTime ?? "")) errors.Add("preferredTime must be HH:MM (24-hour).");
        if (prefs.MaxPerDay is < 0 or > 5) errors.Add("maxPerDay must be between 0 and 5.");
        if (prefs.MaxPerWeek is < 0 or > 21) errors.Add("maxPerWeek must be between 0 and 21.");
        foreach (var trigger in prefs.DisabledTriggers ?? [])
            if (!NotificationConstants.Triggers.Contains(trigger))
                errors.Add($"Unknown disabled trigger '{trigger}'.");
        return errors;
    }

    private static List<string> ValidateState(NotificationLearnerState state)
    {
        var errors = new List<string>();
        if (state.Streak is < 0 or > 3650) errors.Add("streak must be between 0 and 3650.");
        if (state.DaysAway is < 0 or > 3650) errors.Add("daysAway must be between 0 and 3650.");
        if (state.XpToday < 0) errors.Add("xpToday must not be negative.");
        if (state.DailyGoalXp < 0) errors.Add("dailyGoalXp must not be negative.");
        if (state.Name is { Length: > 80 }) errors.Add("name must be at most 80 characters.");
        if (state.Language is { Length: > 40 }) errors.Add("language must be at most 40 characters.");
        return errors;
    }
}
