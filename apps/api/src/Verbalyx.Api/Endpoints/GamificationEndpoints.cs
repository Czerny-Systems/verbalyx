// Purpose: Daily quests, streaks, XP, leagues, leaderboards, achievements, duels (CPU and
// pass-and-play) and championship. All outcomes computed server-side; duels are idempotent.
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Dtos;
using Verbalyx.Api.Services;
using Verbalyx.Api.Validation;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class GamificationEndpoints
{
    public static void Map(RouteGroupBuilder api)
    {
        // ---- Quests and streaks ----
        api.MapGet("/quests/daily", (HttpContext http, IVerbalyxStore store) => Results.Ok(QuestView(http, store, "daily"))).WithTags("Gamification");
        api.MapGet("/quests/weekly", (HttpContext http, IVerbalyxStore store) => Results.Ok(QuestView(http, store, "weekly"))).WithTags("Gamification");
        api.MapGet("/quests", (HttpContext http, IVerbalyxStore store) => Results.Ok(QuestView(http, store, null))).WithTags("Gamification");
        api.MapPost("/quests/{id}/claim", (string id, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var quest = store.Quests.FirstOrDefault(q => q.Id == id);
                if (quest is null) return NotFound("Quest");
                var period = PeriodKey(quest);
                var entry = store.QuestProgress.FirstOrDefault(p => p.UserId == user.Id && p.QuestId == id && p.PeriodKey == period);
                if (entry is null || entry.Progress < quest.Target) return Problem(409, "Quest not completed yet");
                if (entry.Claimed) return Problem(409, "Quest reward already claimed");
                entry.Claimed = true;
                user.Gems += quest.GemReward;
                progress.AwardXp(user, quest.XpReward, $"quest:{id}");
                return Results.Ok(new { questId = id, xpAwarded = quest.XpReward, gemsAwarded = quest.GemReward, userXp = user.Xp, gems = user.Gems });
            }
        }).WithTags("Gamification");
        api.MapGet("/streak", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(new { user.StreakDays, user.StreakFreezes, lastActiveUtc = user.LastActiveUtc, activeToday = user.LastActiveUtc?.Date == DateTimeOffset.UtcNow.Date });
        }).WithTags("Gamification");
        api.MapPost("/streak/freeze", (HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                if (user.StreakFreezes <= 0) return Problem(409, "No streak freezes available");
                user.StreakFreezes--;
                user.LastActiveUtc = DateTimeOffset.UtcNow;
                return Results.Ok(new { user.StreakDays, user.StreakFreezes, frozenFor = DateTimeOffset.UtcNow.ToString("yyyy-MM-dd") });
            }
        }).WithTags("Gamification");
        api.MapPost("/streak/freeze/buy", (HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                const int cost = 30;
                if (user.Gems < cost) return Problem(409, $"Streak freeze costs {cost} gems");
                user.Gems -= cost; user.StreakFreezes++;
                return Results.Ok(new { user.Gems, user.StreakFreezes, cost });
            }
        }).WithTags("Gamification");
        api.MapGet("/streak/calendar", (HttpContext http, IVerbalyxStore store, AnalyticsService analytics, int? days) =>
            Results.Ok(analytics.DailyActivity(CurrentUser(http, store), Math.Clamp(days ?? 30, 1, 90)))).WithTags("Gamification");

        // ---- XP, leagues, leaderboards ----
        api.MapGet("/xp", (HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(new { user.Xp, level = progress.LevelFor(user.Xp), league = progress.LeagueFor(user.Xp), xpToNextLevel = (int)Math.Pow(progress.LevelFor(user.Xp), 2) * 100 - user.Xp });
        }).WithTags("Gamification");
        api.MapGet("/xp/history", (HttpContext http, IVerbalyxStore store, int? page, int? pageSize) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(Page(store.XpEvents.Where(e => e.UserId == user.Id).OrderByDescending(e => e.CreatedUtc), page, pageSize));
        }).WithTags("Gamification");
        api.MapGet("/xp/weekly", (HttpContext http, IVerbalyxStore store, AnalyticsService analytics) =>
            Results.Ok(analytics.DailyActivity(CurrentUser(http, store), 7))).WithTags("Gamification");
        api.MapGet("/leagues", (ProgressService progress) => Results.Ok(new[]
        {
            new { name = "Bronze", minXp = 0 }, new { name = "Silver", minXp = 200 }, new { name = "Gold", minXp = 500 },
            new { name = "Sapphire", minXp = 1000 }, new { name = "Ruby", minXp = 2000 }, new { name = "Diamond", minXp = 4000 },
        })).WithTags("Gamification");
        api.MapGet("/leagues/current", (HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            var user = CurrentUser(http, store);
            var league = progress.LeagueFor(user.Xp);
            var members = store.Users.Where(u => progress.LeagueFor(u.Xp) == league).OrderByDescending(u => u.Xp)
                .Select((u, i) => new { rank = i + 1, u.Id, u.DisplayName, u.Xp, isDemoSeed = u.IsDemoSeed, isYou = u.Id == user.Id }).ToArray();
            return Results.Ok(new { league, members, note = "Demo seed peers are labelled demo seed." });
        }).WithTags("Gamification");
        api.MapGet("/leaderboards/global", (IVerbalyxStore store, int? limit) => Results.Ok(Board(store, limit))).WithTags("Gamification");
        api.MapGet("/leaderboards/weekly", (IVerbalyxStore store, int? limit) =>
        {
            var since = DateTimeOffset.UtcNow.AddDays(-7);
            var rows = store.Users.Select(u => new
            {
                u.Id, u.DisplayName, isDemoSeed = u.IsDemoSeed,
                xp = store.XpEvents.Where(e => e.UserId == u.Id && e.CreatedUtc >= since).Sum(e => e.Amount),
                totalXp = u.Xp,
            }).OrderByDescending(r => r.xp).ThenByDescending(r => r.totalXp).Take(Math.Clamp(limit ?? 20, 1, 100))
              .Select((r, i) => new { rank = i + 1, r.Id, r.DisplayName, r.xp, r.totalXp, r.isDemoSeed }).ToArray();
            return Results.Ok(new { rows, note = "Demo seed peers are labelled demo seed." });
        }).WithTags("Gamification");
        api.MapGet("/leaderboards/language/{code}", (string code, IVerbalyxStore store, int? limit) =>
        {
            var learnerIds = store.Enrollments.Where(e => e.LanguageCode == code).Select(e => e.UserId).ToHashSet();
            var rows = store.Users.Where(u => learnerIds.Contains(u.Id) || u.IsDemoSeed).OrderByDescending(u => u.Xp)
                .Take(Math.Clamp(limit ?? 20, 1, 100))
                .Select((u, i) => new { rank = i + 1, u.Id, u.DisplayName, u.Xp, isDemoSeed = u.IsDemoSeed }).ToArray();
            return Results.Ok(new { languageCode = code, rows, note = "Demo seed peers are labelled demo seed." });
        }).WithTags("Gamification");
        api.MapGet("/leaderboards/friends", (HttpContext http, IVerbalyxStore store) =>
            Results.Ok(Board(store, 20))).WithTags("Gamification");
        api.MapGet("/leaderboards/me", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var rank = store.Users.Count(u => u.Xp > user.Xp) + 1;
            return Results.Ok(new { user.Id, user.Xp, rank, totalLearners = store.Users.Count, note = "Includes labelled demo seed peers." });
        }).WithTags("Gamification");

        // ---- Achievements ----
        api.MapGet("/achievements", (IVerbalyxStore store) => Results.Ok(store.Achievements.ToArray())).WithTags("Gamification");
        api.MapGet("/achievements/mine", (HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            var user = CurrentUser(http, store);
            lock (store.Gate) progress.EvaluateAchievements(user);
            var metrics = progress.Metrics(user);
            return Results.Ok(store.Achievements.Select(a =>
            {
                var unlock = store.AchievementUnlocks.FirstOrDefault(u => u.UserId == user.Id && u.AchievementId == a.Id);
                return new { achievement = a, progress = metrics.GetValueOrDefault(a.Metric), unlocked = unlock is not null, claimed = unlock?.Claimed ?? false, unlockedUtc = unlock?.UnlockedUtc };
            }).ToArray());
        }).WithTags("Gamification");
        api.MapGet("/achievements/{id}", (string id, IVerbalyxStore store) =>
        {
            var achievement = store.Achievements.FirstOrDefault(a => a.Id == id);
            return achievement is null ? NotFound("Achievement") : Results.Ok(achievement);
        }).WithTags("Gamification");
        api.MapPost("/achievements/{id}/claim", (string id, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                progress.EvaluateAchievements(user);
                var achievement = store.Achievements.FirstOrDefault(a => a.Id == id);
                if (achievement is null) return NotFound("Achievement");
                var unlock = store.AchievementUnlocks.FirstOrDefault(u => u.UserId == user.Id && u.AchievementId == id);
                if (unlock is null) return Problem(409, "Achievement not unlocked yet");
                if (unlock.Claimed) return Problem(409, "Achievement reward already claimed");
                unlock.Claimed = true;
                progress.AwardXp(user, achievement.XpReward, $"achievement:{id}");
                return Results.Ok(new { achievementId = id, xpAwarded = achievement.XpReward, userXp = user.Xp });
            }
        }).WithTags("Gamification");

        MapDuels(api);
    }

    private static string PeriodKey(Quest quest) => quest.Kind == "weekly"
        ? $"{DateTimeOffset.UtcNow:yyyy}-W{System.Globalization.ISOWeek.GetWeekOfYear(DateTimeOffset.UtcNow.DateTime):00}"
        : DateTimeOffset.UtcNow.ToString("yyyy-MM-dd");

    private static object QuestView(HttpContext http, IVerbalyxStore store, string? kind)
    {
        var user = CurrentUser(http, store);
        return store.Quests.Where(q => kind is null || q.Kind == kind).Select(q =>
        {
            var entry = store.QuestProgress.FirstOrDefault(p => p.UserId == user.Id && p.QuestId == q.Id && p.PeriodKey == PeriodKey(q));
            return new { quest = q, progress = entry?.Progress ?? 0, completed = (entry?.Progress ?? 0) >= q.Target, claimed = entry?.Claimed ?? false, periodKey = PeriodKey(q) };
        }).ToArray();
    }

    private static object Board(IVerbalyxStore store, int? limit) => new
    {
        rows = store.Users.OrderByDescending(u => u.Xp).Take(Math.Clamp(limit ?? 20, 1, 100))
            .Select((u, i) => new { rank = i + 1, u.Id, u.DisplayName, u.Xp, u.StreakDays, isDemoSeed = u.IsDemoSeed }).ToArray(),
        note = "Demo seed peers are labelled demo seed and are not real users.",
    };

    private static object DuelView(IVerbalyxStore store, Duel duel)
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

    private static void MapDuels(RouteGroupBuilder api)
    {
        api.MapPost("/duels", (DuelCreateRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.DuelMode(req.Mode).Concat(Validators.Range(req.CpuSkill, 0, 100, "cpuSkill"))
                .Concat(Validators.Range(req.Rounds, 1, 20, "rounds")).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var replayId = IdempotentReplay(http, store, $"duel-create:{user.Id}");
                if (replayId is not null && store.Duels.FirstOrDefault(d => d.Id == replayId) is { } replay)
                    return Results.Ok(new { duel = DuelView(store, replay), idempotentReplay = true });
                var lessonIds = store.Lessons.Where(l => l.LanguageCode == req.LanguageCode).Select(l => l.Id).ToHashSet();
                var exercises = store.Exercises.Where(e => lessonIds.Contains(e.LessonId)).Take(req.Rounds).ToArray();
                if (exercises.Length == 0) return NotFound("Exercises for language");
                var duel = new Duel
                {
                    Mode = req.Mode, LanguageCode = req.LanguageCode, PlayerOneId = user.Id,
                    PlayerTwoId = req.Mode == "pass-and-play" ? "player-two" : "cpu",
                    PlayerTwoName = req.Mode == "pass-and-play" ? (req.OpponentName ?? "Player Two") : "CPU",
                    CpuSkill = req.CpuSkill, ExerciseIds = exercises.Select(e => e.Id).ToArray(),
                };
                store.Duels.Add(duel);
                RememberIdempotent(http, store, $"duel-create:{user.Id}", duel.Id);
                store.AuditLog(user.Id, "duel.create", "duel", duel.Id, req.Mode);
                return Results.Created($"/api/v1/duels/{duel.Id}", new { duel = DuelView(store, duel), idempotentReplay = false });
            }
        }).WithTags("Duels");
        api.MapGet("/duels", (HttpContext http, IVerbalyxStore store, string? status, int? page, int? pageSize) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(Page(store.Duels.Where(d => d.PlayerOneId == user.Id && (status is null || d.Status == status))
                .OrderByDescending(d => d.CreatedUtc).Select(d => DuelView(store, d)), page, pageSize));
        }).WithTags("Duels");
        api.MapGet("/duels/history", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var mine = store.Duels.Where(d => d.PlayerOneId == user.Id).ToArray();
            return Results.Ok(new
            {
                played = mine.Count(d => d.Status == "finished"),
                won = mine.Count(d => d.WinnerId == user.Id),
                drawn = mine.Count(d => d.Status == "finished" && d.WinnerId is null),
                lost = mine.Count(d => d.Status == "finished" && d.WinnerId is not null && d.WinnerId != user.Id),
                recent = mine.OrderByDescending(d => d.CreatedUtc).Take(10).Select(d => DuelView(store, d)).ToArray(),
            });
        }).WithTags("Duels");
        api.MapGet("/duels/{id}", (string id, IVerbalyxStore store) =>
        {
            var duel = store.Duels.FirstOrDefault(d => d.Id == id);
            return duel is null ? NotFound("Duel") : Results.Ok(DuelView(store, duel));
        }).WithTags("Duels");
        api.MapPost("/duels/{id}/answer", (string id, DuelAnswerRequest req, HttpContext http, IVerbalyxStore store, DuelService duels, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var duel = store.Duels.FirstOrDefault(d => d.Id == id);
                if (duel is null) return NotFound("Duel");
                if (duel.Status != "active") return Problem(409, "Duel is not active");
                var roundKey = $"{duel.RoundIndex}:{req.PlayerId ?? user.Id}";
                var idemKey = http.Request.Headers["Idempotency-Key"].FirstOrDefault();
                if (!string.IsNullOrWhiteSpace(idemKey) && duel.AnsweredKeys.Contains($"idem:{idemKey}"))
                    return Results.Ok(new { duel = DuelView(store, duel), idempotentReplay = true });
                if (duel.RoundIndex >= duel.ExerciseIds.Length) return Problem(409, "Duel has no rounds left");
                var exercise = store.Exercises.First(e => e.Id == duel.ExerciseIds[duel.RoundIndex]);
                var correct = Validators.AnswersMatch(req.Given ?? "", exercise.CorrectAnswer);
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
                if (!string.IsNullOrWhiteSpace(idemKey)) duel.AnsweredKeys.Add($"idem:{idemKey}");
                duel.AnsweredKeys.Add(roundKey);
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
                return Results.Ok(new
                {
                    correct, correctAnswer = exercise.CorrectAnswer, cpuCorrect, finished, xpAwarded,
                    duel = DuelView(store, duel), idempotentReplay = false,
                });
            }
        }).WithTags("Duels");
        api.MapPost("/duels/{id}/forfeit", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var duel = store.Duels.FirstOrDefault(d => d.Id == id && d.PlayerOneId == user.Id);
                if (duel is null) return NotFound("Duel");
                duel.Status = "finished"; duel.WinnerId = duel.PlayerTwoId;
                return Results.Ok(DuelView(store, duel));
            }
        }).WithTags("Duels");
        api.MapPost("/duels/{id}/rematch", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var original = store.Duels.FirstOrDefault(d => d.Id == id);
                if (original is null) return NotFound("Duel");
                var duel = new Duel
                {
                    Mode = original.Mode, LanguageCode = original.LanguageCode, PlayerOneId = user.Id,
                    PlayerTwoId = original.PlayerTwoId, PlayerTwoName = original.PlayerTwoName,
                    CpuSkill = original.CpuSkill, ExerciseIds = original.ExerciseIds,
                };
                store.Duels.Add(duel);
                return Results.Created($"/api/v1/duels/{duel.Id}", DuelView(store, duel));
            }
        }).WithTags("Duels");

        // ---- Championship ----
        api.MapGet("/championship", (IVerbalyxStore store) =>
            Results.Ok(store.Championships.OrderByDescending(c => c.CreatedUtc).ToArray())).WithTags("Duels");
        api.MapPost("/championship", (ChampionshipCreateRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                if (!store.Languages.Any(l => l.Code == req.LanguageCode)) return NotFound("Language");
                var championship = new Championship { LanguageCode = req.LanguageCode, Title = req.Title ?? $"{req.LanguageCode.ToUpperInvariant()} Championship", EntrantIds = [user.Id, "cpu"] };
                store.Championships.Add(championship);
                store.AuditLog(user.Id, "championship.create", "championship", championship.Id);
                return Results.Created($"/api/v1/championship/{championship.Id}", championship);
            }
        }).WithTags("Duels");
        api.MapGet("/championship/{id}", (string id, IVerbalyxStore store) =>
        {
            var championship = store.Championships.FirstOrDefault(c => c.Id == id);
            return championship is null ? NotFound("Championship") : Results.Ok(championship);
        }).WithTags("Duels");
        api.MapPost("/championship/{id}/enter", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var championship = store.Championships.FirstOrDefault(c => c.Id == id);
                if (championship is null) return NotFound("Championship");
                if (!championship.EntrantIds.Contains(user.Id)) championship.EntrantIds.Add(user.Id);
                return Results.Ok(championship);
            }
        }).WithTags("Duels");
        api.MapPost("/championship/{id}/start", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var championship = store.Championships.FirstOrDefault(c => c.Id == id);
                if (championship is null) return NotFound("Championship");
                var lessonIds = store.Lessons.Where(l => l.LanguageCode == championship.LanguageCode).Select(l => l.Id).ToHashSet();
                var exercises = store.Exercises.Where(e => lessonIds.Contains(e.LessonId)).Take(5).Select(e => e.Id).ToArray();
                if (exercises.Length == 0) return NotFound("Exercises for language");
                var match = new Duel { Mode = "championship", LanguageCode = championship.LanguageCode, PlayerOneId = user.Id, PlayerTwoId = "cpu", PlayerTwoName = "CPU Champion", CpuSkill = 65, ExerciseIds = exercises, ChampionshipId = championship.Id };
                store.Duels.Add(match);
                championship.MatchIds.Add(match.Id);
                championship.Status = "in-progress";
                return Results.Created($"/api/v1/duels/{match.Id}", new { championship, match = DuelView(store, match) });
            }
        }).WithTags("Duels");
        api.MapGet("/championship/{id}/bracket", (string id, IVerbalyxStore store) =>
        {
            var championship = store.Championships.FirstOrDefault(c => c.Id == id);
            if (championship is null) return NotFound("Championship");
            return Results.Ok(new
            {
                championship,
                matches = store.Duels.Where(d => d.ChampionshipId == id).Select(d => DuelView(store, d)).ToArray(),
            });
        }).WithTags("Duels");
        api.MapGet("/championship/{id}/matches", (string id, IVerbalyxStore store) =>
            Results.Ok(store.Duels.Where(d => d.ChampionshipId == id).Select(d => DuelView(store, d)).ToArray())).WithTags("Duels");
        api.MapPost("/championship/{id}/finish", (string id, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var championship = store.Championships.FirstOrDefault(c => c.Id == id);
                if (championship is null) return NotFound("Championship");
                var matches = store.Duels.Where(d => d.ChampionshipId == id && d.Status == "finished").ToArray();
                if (matches.Length == 0) return Problem(409, "No finished championship matches yet");
                championship.ChampionId = matches.Count(m => m.WinnerId == user.Id) >= matches.Length / 2.0 + 0.5 ? user.Id : "cpu";
                championship.Status = "finished";
                if (championship.ChampionId == user.Id) progress.AwardXp(user, 100, $"championship:{id}");
                store.AuditLog(user.Id, "championship.finish", "championship", id, championship.ChampionId);
                return Results.Ok(championship);
            }
        }).WithTags("Duels");
    }
}
