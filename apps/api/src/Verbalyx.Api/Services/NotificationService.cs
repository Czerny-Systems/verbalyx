// Purpose: Playful notification ("nudge") service: template catalog, deterministic
// selection, scheduling planner, learner preferences, Web Push subscription store and
// in-app inbox. Mirrors the web engine (apps/web/src/engine/nudges.ts +
// iconMood.ts) so client and server agree on copy, caps and mood. Tone rule, both
// sides: playful and warm, never abusive guilt. Delivery honesty: storing a Web
// Push subscription is not delivery; sending needs VAPID keys in the environment
// (VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY / VAPID_SUBJECT) and a push sender, and
// every response says which state we are in via deliveryStatus. Storage honesty:
// preferences/subscriptions/inbox live in this singleton's memory in this build
// (disjoint from the snapshot store); production persists them in PostgreSQL.
using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
namespace Verbalyx.Api.Services;

// ===== Types / Interfaces =====

/// <summary>One notification template; {name} {language} {streak} {daysAway} {xpToGoal} {league} {milestone} are substituted at render time.</summary>
public sealed record NotificationTemplateDto(string Id, string Trigger, string Title, string Body, string Tone);

/// <summary>Learner facts a nudge may personalize with, supplied by the client or derived server-side.</summary>
public sealed class NotificationLearnerState
{
    public string? Name { get; set; }
    public string? Language { get; set; }
    public int Streak { get; set; }
    public int DaysAway { get; set; }
    public bool PracticedToday { get; set; }
    public int XpToday { get; set; }
    public int DailyGoalXp { get; set; }
    public string? League { get; set; }
    public string? Milestone { get; set; }
    public bool JustReturned { get; set; }
    public bool GoalMet { get; set; }
}

/// <summary>Learner-controlled notification preferences. Opt-in is explicit and defaults off.</summary>
public sealed class NotificationPreferences
{
    public bool OptedIn { get; set; }
    public string QuietStart { get; set; } = "22:00";
    public string QuietEnd { get; set; } = "08:00";
    public int MaxPerDay { get; set; } = 1;
    public int MaxPerWeek { get; set; } = 4;
    public string PreferredTime { get; set; } = "18:30";
    public List<string> DisabledTriggers { get; set; } = [];
}

/// <summary>One previously sent nudge, for caps, cooldowns and no-repeat selection.</summary>
public sealed class NotificationHistoryEntry
{
    public string Trigger { get; set; } = "";
    public string TemplateId { get; set; } = "";
    public DateTimeOffset SentAtUtc { get; set; }
}

/// <summary>POST /notifications/plan body: learner state plus planning inputs.</summary>
public sealed class NotificationPlanRequest
{
    public NotificationLearnerState State { get; set; } = new();
    /// <summary>Optional preference override; stored preferences are used when omitted.</summary>
    public NotificationPreferences? Preferences { get; set; }
    public List<NotificationHistoryEntry> History { get; set; } = [];
    /// <summary>Planning instant; defaults to server now. Explicit values make plans reproducible.</summary>
    public DateTimeOffset? NowUtc { get; set; }
    /// <summary>Learner's UTC offset in minutes (e.g. -240 for EDT), so quiet hours and preferred time are local.</summary>
    public int TimezoneOffsetMinutes { get; set; }
    public int HorizonDays { get; set; } = 14;
}

/// <summary>One rendered nudge placed on the calendar by the planner.</summary>
public sealed record ScheduledNotificationDto(
    string Trigger, string TemplateId, string Title, string Body, string Tone, DateTimeOffset ScheduledAtUtc);

/// <summary>Planner output, including the icon mood and honest delivery status.</summary>
public sealed record NotificationPlanDto(
    ScheduledNotificationDto[] Scheduled, string IconMood, string DeliveryStatus, string Note);

/// <summary>Web Push subscription as produced by PushManager.subscribe() in the browser.</summary>
public sealed class PushSubscriptionRequest
{
    public string Endpoint { get; set; } = "";
    public PushSubscriptionKeys Keys { get; set; } = new();
    public DateTimeOffset? ExpirationTime { get; set; }
}

public sealed class PushSubscriptionKeys
{
    public string P256dh { get; set; } = "";
    public string Auth { get; set; } = "";
}

/// <summary>Redacted subscription view: endpoint and metadata, never the key material.</summary>
public sealed record PushSubscriptionViewDto(string Endpoint, DateTimeOffset CreatedUtc, DateTimeOffset? ExpirationTime);

/// <summary>One in-app inbox item: a nudge the learner can read inside Verbalyx.</summary>
public sealed class InboxItem
{
    public string Id { get; set; } = Guid.NewGuid().ToString("n");
    public string UserId { get; set; } = "";
    public string Trigger { get; set; } = "";
    public string TemplateId { get; set; } = "";
    public string Title { get; set; } = "";
    public string Body { get; set; } = "";
    public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? ReadUtc { get; set; }
}

/// <summary>POST /notifications/inbox body: render one nudge into the inbox now.</summary>
public sealed class InboxCreateRequest
{
    /// <summary>Trigger to render; when omitted it is derived from the learner state.</summary>
    public string? Trigger { get; set; }
    public NotificationLearnerState State { get; set; } = new();
}

// ===== Constants =====

public static class NotificationConstants
{
    /// <summary>All triggers, mirroring the web engine's NUDGE_TRIGGERS.</summary>
    public static readonly string[] Triggers =
    [
        "streak-risk", "inactive-1", "inactive-3", "inactive-7", "inactive-30",
        "inactive-90", "inactive-180", "inactive-365", "welcome-back",
        "goal-almost", "league", "milestone",
    ];

    /// <summary>Per-trigger cooldowns in hours, mirroring DEFAULT_COOLDOWN_HOURS in nudges.ts.</summary>
    public static readonly IReadOnlyDictionary<string, int> CooldownHours =
        new Dictionary<string, int>
        {
            ["streak-risk"] = 20,
            ["inactive-1"] = 36,
            ["inactive-3"] = 72,
            ["inactive-7"] = 120,
            ["inactive-30"] = 336,
            ["inactive-90"] = 720,
            ["inactive-180"] = 1440,
            ["inactive-365"] = 2160,
            ["welcome-back"] = 24 * 365,
            ["goal-almost"] = 20,
            ["league"] = 72,
            ["milestone"] = 24 * 365,
        };

    public const int WelcomeBackMinDays = 90;
}

// ===== Core Logic =====

public sealed class NotificationService(IConfiguration configuration)
{
    // In-memory stores for this build (see file header); keyed by user id.
    private readonly ConcurrentDictionary<string, NotificationPreferences> _preferences = new();
    private readonly ConcurrentDictionary<string, List<StoredSubscription>> _subscriptions = new();
    private readonly ConcurrentDictionary<string, List<InboxItem>> _inbox = new();
    private readonly object _gate = new();

    private sealed record StoredSubscription(
        string Endpoint, string P256dh, string Auth, DateTimeOffset CreatedUtc, DateTimeOffset? ExpirationTime);

    // ---- Delivery honesty -------------------------------------------------

    private string? VapidPublicKey =>
        configuration["VAPID_PUBLIC_KEY"] ?? configuration["Verbalyx:VapidPublicKey"];
    private string? VapidPrivateKey =>
        configuration["VAPID_PRIVATE_KEY"] ?? configuration["Verbalyx:VapidPrivateKey"];
    private string? VapidSubject =>
        configuration["VAPID_SUBJECT"] ?? configuration["Verbalyx:VapidSubject"];

    /// <summary>
    /// "not-configured" until VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY and VAPID_SUBJECT
    /// are all present in the environment; "configured" once they are. Even then,
    /// no push sender is wired in this build, so nothing claims a push was sent:
    /// subscriptions are stored and plans/inbox items are real, delivery is not.
    /// </summary>
    public string DeliveryStatus =>
        string.IsNullOrWhiteSpace(VapidPublicKey)
        || string.IsNullOrWhiteSpace(VapidPrivateKey)
        || string.IsNullOrWhiteSpace(VapidSubject)
            ? "not-configured"
            : "configured";

    public string DeliveryNote => DeliveryStatus == "not-configured"
        ? "Web Push delivery is not configured: set VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY and VAPID_SUBJECT in the environment. Subscriptions are stored and in-app inbox nudges work; no push is sent."
        : "VAPID keys are configured. The push sender is not wired in this build, so subscriptions are stored and plans computed, but no push is sent yet.";

    /// <summary>The VAPID public key is meant to be public: browsers need it to subscribe.</summary>
    public string? PublicVapidKey => string.IsNullOrWhiteSpace(VapidPublicKey) ? null : VapidPublicKey;

    // ---- Template catalog -------------------------------------------------
    // Server copy of the catalog (the web engine carries the full set; triggers,
    // tone and the signature examples match exactly on both sides).

    private static readonly IReadOnlyDictionary<string, (string Title, string Body, string Tone)[]> CatalogRows =
        new Dictionary<string, (string, string, string)[]>
        {
            ["streak-risk"] =
            [
                ("Your {streak}-day streak says hi", "It would be a bummer to lose all that hard work, practice {language} today!", "playful"),
                ("{name}, the streak is holding its breath", "Your {streak}-day {language} streak just needs one short lesson to keep breathing easy.", "playful"),
                ("So close to another day", "One tiny {language} lesson, {name}, and your {streak}-day streak lives to tell the tale.", "warm"),
                ("Your future self sent a note", "It says: \"Thanks for the {language} lesson, {name}.\" Your {streak}-day streak agrees.", "playful"),
            ],
            ["inactive-1"] =
            [
                ("Missed you yesterday, {name}", "One day off is just a rest day. Your {language} words kept your seat warm.", "warm"),
                ("Knock knock, {name}", "Who is there? Your {language} streak, hoping for a five-minute visit.", "playful"),
                ("A gentle hello", "No catch-up marathon needed, {name}. One small {language} lesson and you are rolling again.", "gentle"),
            ],
            ["inactive-3"] =
            [
                ("Three days, {name}!", "Your {language} vocabulary has started a small book club without you. Come reclaim your chair.", "playful"),
                ("We saved you a seat", "It has been {daysAway} days, {name}. One short {language} lesson and it will feel like home again.", "warm"),
                ("Small step, big comeback", "No need to make up for {daysAway} days at once. One lesson, {name}, that is the whole plan.", "gentle"),
            ],
            ["inactive-7"] =
            [
                ("A week already, {name}?", "Your {language} words threw a tiny parade to welcome you back. One lesson to attend.", "playful"),
                ("We kept the light on", "It has been {daysAway} days, {name}, and your {language} progress is patiently waiting, not judging.", "warm"),
                ("Your vocabulary wrote a poem", "It rhymes badly and misses you. Rescue it with one {language} lesson, {name}.", "playful"),
            ],
            ["inactive-30"] =
            [
                ("A month, {name}!", "Your {language} words have been telling stories about you. Come give them a new chapter.", "playful"),
                ("Long time, {name}", "{daysAway} days away and your {language} progress is still here, dusted off and ready.", "warm"),
                ("Life happens, languages wait", "Busy month, {name}? Your {language} kept your place without a single complaint.", "gentle"),
            ],
            ["inactive-90"] =
            [
                ("Is that really you, {name}?", "Three months away and your {language} words still remember your name. Come say hello.", "playful"),
                ("A familiar face!", "It has been {daysAway} days, {name}. Your {language} path kept your bookmark exactly in place.", "warm"),
                ("No explaining needed", "Life took you elsewhere for a while, {name}. Your {language} is simply glad you are back.", "gentle"),
            ],
            ["inactive-180"] =
            [
                ("Half a year, {name}!", "Your {language} vocabulary aged like a fine story. Come hear how it ends, one lesson at a time.", "playful"),
                ("Still rooting for you", "{daysAway} days away changes nothing, {name}. Your {language} progress waited without a fuss.", "warm"),
                ("Whenever you are ready", "No rush at all, {name}. When {language} calls again, we will be here.", "gentle"),
            ],
            ["inactive-365"] =
            [
                ("A whole year, {name}!", "Your {language} words kept a candle lit. Come see how much you still remember.", "playful"),
                ("Anniversary edition", "{daysAway} days since your last lesson, {name}, and your progress is still safely yours.", "warm"),
                ("You might surprise yourself", "A year away and some {language} will still feel familiar, {name}. Try a gentle review.", "warm"),
            ],
            ["welcome-back"] =
            [
                ("Welcome back, {name}!", "{name}, is that really you? Welcome back my friend!", "warm"),
                ("The prodigal learner returns", "We kept your {language} seat, your progress and the good snacks, {name}. Welcome home.", "playful"),
                ("Home again, {name}", "No catch-up pressure at all. One easy {language} win to celebrate being back.", "gentle"),
            ],
            ["goal-almost"] =
            [
                ("So close, {name}!", "Only {xpToGoal} XP between you and today's {language} goal. One short lesson does it.", "playful"),
                ("The finish line is waving", "{xpToGoal} XP to go, {name}. Your {language} goal is basically already yours.", "warm"),
                ("One lesson from glory", "Well, goal-glory, {name}: {xpToGoal} XP left in {language} today. You have got this.", "playful"),
            ],
            ["league"] =
            [
                ("League news, {name}", "Your {league} league table is shifting. One {language} lesson keeps your spot comfy.", "playful"),
                ("Hold your ground, kindly", "You are doing well in {league}, {name}. A little {language} today protects the position.", "warm"),
                ("Friendly rivalry update", "Someone in your {league} league just practised {language}. Your move, {name}, whenever ready.", "gentle"),
            ],
            ["milestone"] =
            [
                ("Milestone unlocked, {name}!", "{milestone}. That is real, earned progress in {language}. Take a bow.", "proud"),
                ("Confetti, officially", "You reached {milestone} in {language}, {name}. We checked twice because it is that good.", "playful"),
                ("A moment worth marking", "{milestone}. Small lessons, stacked daily, built this, {name}.", "warm"),
            ],
        };

    /// <summary>The catalog as DTOs with stable, trigger-prefixed ids; optionally filtered to one trigger.</summary>
    public NotificationTemplateDto[] Templates(string? trigger = null) =>
        NotificationConstants.Triggers
            .Where(t => trigger is null || t == trigger)
            .SelectMany(t => CatalogRows[t].Select((row, index) =>
                new NotificationTemplateDto($"{t}-{index + 1}", t, row.Title, row.Body, row.Tone)))
            .ToArray();

    /// <summary>Deterministic template pick (SHA-256 of seed+trigger), never repeating the last template used.</summary>
    public NotificationTemplateDto PickTemplate(string trigger, string seed, string? lastTemplateId = null)
    {
        var options = Templates(trigger);
        if (options.Length == 0) throw new ArgumentException($"Unknown notification trigger '{trigger}'.", nameof(trigger));
        var hash = SHA256.HashData(Encoding.UTF8.GetBytes($"{seed}:{trigger}"));
        var index = BitConverter.ToUInt32(hash, 0) % (uint)options.Length;
        if (options.Length > 1 && options[index].Id == lastTemplateId)
            index = (index + 1) % (uint)options.Length;
        return options[index];
    }

    /// <summary>Substitute personalization placeholders, with kind fallbacks for unknown facts.</summary>
    public (string Title, string Body) Render(NotificationTemplateDto template, NotificationLearnerState state)
    {
        string Fill(string text)
        {
            var filled = text
                .Replace("{name}", string.IsNullOrWhiteSpace(state.Name) ? "friend" : state.Name.Trim())
                .Replace("{language}", string.IsNullOrWhiteSpace(state.Language) ? "your language" : state.Language.Trim())
                .Replace("{streak}", Math.Max(0, state.Streak).ToString())
                .Replace("{daysAway}", Math.Max(0, state.DaysAway).ToString())
                .Replace("{xpToGoal}", Math.Max(0, state.DailyGoalXp - state.XpToday).ToString())
                .Replace("{league}", string.IsNullOrWhiteSpace(state.League) ? "your league" : state.League.Trim())
                .Replace("{milestone}", string.IsNullOrWhiteSpace(state.Milestone) ? "a new milestone" : state.Milestone.Trim());
            return filled.StartsWith("friend", StringComparison.Ordinal)
                ? "Friend" + filled["friend".Length..]
                : filled;
        }
        return (Fill(template.Title), Fill(template.Body));
    }

    // ---- Trigger derivation and icon mood (mirrors the web engine) --------

    public static string? InactiveTriggerFor(int daysAway) => daysAway switch
    {
        >= 365 => "inactive-365",
        >= 180 => "inactive-180",
        >= 90 => "inactive-90",
        >= 30 => "inactive-30",
        >= 7 => "inactive-7",
        >= 3 => "inactive-3",
        >= 1 => "inactive-1",
        _ => null,
    };

    /// <summary>Candidate triggers for a state, highest priority first (welcome-back before everything).</summary>
    public static List<string> CandidateTriggers(NotificationLearnerState state)
    {
        var candidates = new List<string>();
        if (state.JustReturned && state.DaysAway >= NotificationConstants.WelcomeBackMinDays)
            candidates.Add("welcome-back");
        if (!string.IsNullOrWhiteSpace(state.Milestone))
            candidates.Add("milestone");
        if (state.DailyGoalXp > 0 && state.XpToday > 0 && state.XpToday < state.DailyGoalXp
            && state.DailyGoalXp - state.XpToday <= Math.Ceiling(state.DailyGoalXp * 0.25))
            candidates.Add("goal-almost");
        if (state.Streak >= 2 && !state.PracticedToday && state.DaysAway == 0)
            candidates.Add("streak-risk");
        var inactive = InactiveTriggerFor(state.DaysAway);
        if (inactive is not null && !state.JustReturned)
            candidates.Add(inactive);
        if (!string.IsNullOrWhiteSpace(state.League) && state.DaysAway == 0 && !state.PracticedToday)
            candidates.Add("league");
        return candidates;
    }

    /// <summary>Icon mood for a learner state; thresholds mirror iconMood.ts exactly.</summary>
    public static string IconMoodFor(NotificationLearnerState state)
    {
        int[] streakMilestones = [7, 14, 30, 50, 100, 180, 365];
        if ((state.JustReturned && state.DaysAway >= NotificationConstants.WelcomeBackMinDays)
            || !string.IsNullOrWhiteSpace(state.Milestone)
            || (state.GoalMet && streakMilestones.Contains(state.Streak)))
            return "celebrating";
        if (state.GoalMet && state.Streak >= 3) return "proud";
        if (state.PracticedToday || state.GoalMet || state.JustReturned) return "happy";
        return state.DaysAway switch
        {
            <= 1 => "content",
            <= 3 => "worried",
            <= 6 => "sad",
            <= 29 => "angry",
            _ => "sleeping",
        };
    }

    // ---- Preferences -------------------------------------------------------

    public NotificationPreferences PreferencesFor(string userId) =>
        _preferences.GetOrAdd(userId, _ => new NotificationPreferences());

    public NotificationPreferences SavePreferences(string userId, NotificationPreferences preferences)
    {
        _preferences[userId] = preferences;
        return preferences;
    }

    // ---- Planner -----------------------------------------------------------

    private static int? ParseMinutes(string time)
    {
        var match = Regex.Match(time.Trim(), "^([01]\\d|2[0-3]):([0-5]\\d)$");
        return match.Success ? int.Parse(match.Groups[1].Value) * 60 + int.Parse(match.Groups[2].Value) : null;
    }

    private static bool IsQuietLocal(DateTime local, NotificationPreferences prefs)
    {
        var start = ParseMinutes(prefs.QuietStart);
        var end = ParseMinutes(prefs.QuietEnd);
        if (start is null || end is null) return false;
        var minutes = local.Hour * 60 + local.Minute;
        if (start == end) return true;
        return start < end
            ? minutes >= start && minutes < end
            : minutes >= start || minutes < end;
    }

    private static DateTime QuietEndLocal(DateTime local, NotificationPreferences prefs)
    {
        if (!IsQuietLocal(local, prefs)) return local;
        var end = ParseMinutes(prefs.QuietEnd);
        if (end is null) return local;
        var result = local.Date.AddMinutes(end.Value);
        return result <= local ? result.AddDays(1) : result;
    }

    /// <summary>
    /// Plan the coming nudges assuming the learner stays away: preferred local
    /// time, outside quiet hours, within daily/weekly caps and per-trigger
    /// cooldowns, never repeating the last template. Empty when not opted in.
    /// </summary>
    public NotificationPlanDto Plan(string userId, NotificationPlanRequest request)
    {
        var prefs = request.Preferences ?? PreferencesFor(userId);
        var mood = IconMoodFor(request.State);
        if (!prefs.OptedIn)
            return new NotificationPlanDto([], mood, DeliveryStatus,
                "Notifications are opted out, so no nudges are planned. " + DeliveryNote);

        var nowUtc = request.NowUtc ?? DateTimeOffset.UtcNow;
        var offset = TimeSpan.FromMinutes(Math.Clamp(request.TimezoneOffsetMinutes, -14 * 60, 14 * 60));
        var localNow = (nowUtc + offset).DateTime;
        var horizon = Math.Clamp(request.HorizonDays, 1, 31);
        var preferred = ParseMinutes(prefs.PreferredTime) ?? ParseMinutes("18:30")!.Value;
        var history = request.History
            .Select(h => new NotificationHistoryEntry { Trigger = h.Trigger, TemplateId = h.TemplateId, SentAtUtc = h.SentAtUtc })
            .ToList();
        var planned = new List<ScheduledNotificationDto>();

        for (var day = 0; day < horizon; day++)
        {
            // Project the state forward; today's events expire after day 0.
            var projected = day == 0
                ? request.State
                : new NotificationLearnerState
                {
                    Name = request.State.Name,
                    Language = request.State.Language,
                    Streak = request.State.Streak,
                    DaysAway = Math.Max(0, request.State.DaysAway) + day,
                    PracticedToday = false,
                    XpToday = 0,
                    DailyGoalXp = request.State.DailyGoalXp,
                };
            var candidates = CandidateTriggers(projected);
            if (candidates.Count == 0) continue;

            var slotLocal = localNow.Date.AddDays(day).AddMinutes(preferred);
            if (day == 0 && slotLocal < localNow) slotLocal = localNow;
            var whenLocal = QuietEndLocal(slotLocal, prefs);
            var whenUtc = new DateTimeOffset(whenLocal, offset).ToUniversalTime();
            if (whenUtc > nowUtc.AddDays(horizon)) continue;

            foreach (var trigger in candidates)
            {
                if (prefs.DisabledTriggers.Contains(trigger)) continue;
                // Frequency caps: same local calendar day, and rolling seven days.
                var sameDay = history.Count(h => (h.SentAtUtc + offset).Date == whenLocal.Date);
                if (sameDay >= Math.Max(0, prefs.MaxPerDay)) continue;
                var lastWeek = history.Count(h => h.SentAtUtc > whenUtc.AddDays(-7) && h.SentAtUtc <= whenUtc);
                if (lastWeek >= Math.Max(0, prefs.MaxPerWeek)) continue;
                // Per-trigger cooldown.
                var cooldown = TimeSpan.FromHours(NotificationConstants.CooldownHours.GetValueOrDefault(trigger, 24));
                var lastSame = history.Where(h => h.Trigger == trigger)
                    .Select(h => (DateTimeOffset?)h.SentAtUtc).Max();
                if (lastSame is not null && whenUtc - lastSame.Value < cooldown) continue;

                var lastTemplateId = history.LastOrDefault(h => h.Trigger == trigger)?.TemplateId;
                var template = PickTemplate(trigger, $"{userId}:{whenLocal:yyyy-MM-dd}", lastTemplateId);
                var (title, body) = Render(template, projected);
                planned.Add(new ScheduledNotificationDto(trigger, template.Id, title, body, template.Tone, whenUtc));
                history.Add(new NotificationHistoryEntry
                {
                    Trigger = trigger, TemplateId = template.Id, SentAtUtc = whenUtc,
                });
                break; // one nudge per simulated day at most
            }
        }

        return new NotificationPlanDto(
            planned.OrderBy(p => p.ScheduledAtUtc).ToArray(), mood, DeliveryStatus, DeliveryNote);
    }

    // ---- Web Push subscriptions -------------------------------------------

    /// <summary>Store (or refresh) a subscription; upserts by endpoint. Returns true when newly created.</summary>
    public bool SaveSubscription(string userId, PushSubscriptionRequest request)
    {
        lock (_gate)
        {
            var list = _subscriptions.GetOrAdd(userId, _ => []);
            var existing = list.FindIndex(s => s.Endpoint == request.Endpoint);
            var stored = new StoredSubscription(
                request.Endpoint, request.Keys.P256dh, request.Keys.Auth,
                existing >= 0 ? list[existing].CreatedUtc : DateTimeOffset.UtcNow,
                request.ExpirationTime);
            if (existing >= 0) { list[existing] = stored; return false; }
            list.Add(stored);
            return true;
        }
    }

    public PushSubscriptionViewDto[] SubscriptionsFor(string userId)
    {
        lock (_gate)
        {
            return _subscriptions.GetValueOrDefault(userId, [])
                .Select(s => new PushSubscriptionViewDto(s.Endpoint, s.CreatedUtc, s.ExpirationTime))
                .ToArray();
        }
    }

    public bool RemoveSubscription(string userId, string endpoint)
    {
        lock (_gate)
        {
            var list = _subscriptions.GetValueOrDefault(userId);
            return list is not null && list.RemoveAll(s => s.Endpoint == endpoint) > 0;
        }
    }

    // ---- In-app inbox -------------------------------------------------------

    /// <summary>Render one nudge into the learner's inbox right now.</summary>
    public InboxItem AddToInbox(string userId, string trigger, NotificationLearnerState state)
    {
        lock (_gate)
        {
            var list = _inbox.GetOrAdd(userId, _ => []);
            var lastTemplateId = list.LastOrDefault(i => i.Trigger == trigger)?.TemplateId;
            var template = PickTemplate(trigger, $"{userId}:{DateTimeOffset.UtcNow:yyyy-MM-dd}", lastTemplateId);
            var (title, body) = Render(template, state);
            var item = new InboxItem
            {
                UserId = userId, Trigger = trigger, TemplateId = template.Id, Title = title, Body = body,
            };
            list.Add(item);
            return item;
        }
    }

    public InboxItem[] InboxFor(string userId, bool unreadOnly)
    {
        lock (_gate)
        {
            return _inbox.GetValueOrDefault(userId, [])
                .Where(i => !unreadOnly || i.ReadUtc is null)
                .OrderByDescending(i => i.CreatedUtc)
                .ToArray();
        }
    }

    public InboxItem? MarkRead(string userId, string id)
    {
        lock (_gate)
        {
            var item = _inbox.GetValueOrDefault(userId, []).FirstOrDefault(i => i.Id == id);
            if (item is not null) item.ReadUtc ??= DateTimeOffset.UtcNow;
            return item;
        }
    }

    public int MarkAllRead(string userId)
    {
        lock (_gate)
        {
            var unread = _inbox.GetValueOrDefault(userId, []).Where(i => i.ReadUtc is null).ToList();
            foreach (var item in unread) item.ReadUtc = DateTimeOffset.UtcNow;
            return unread.Count;
        }
    }
}
