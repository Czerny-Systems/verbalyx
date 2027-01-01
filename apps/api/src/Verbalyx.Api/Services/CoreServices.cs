// Purpose: Server-authoritative domain services: password hashing (demo auth), SM-2 SRS, scoring,
// placement levelling, duel/CPU logic, XP/leagues/quests/achievements, streaks and analytics.
using System.Security.Cryptography;
using System.Text;
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Validation;
namespace Verbalyx.Api.Services;

// ===== Constants =====
public static class VerbalyxConstants
{
    public const int PassPercent = 60;
    public const double MinEaseFactor = 1.3;
    public const string CanonicalUrl = "https://www.czernysystems.com";
}

// ===== Core Logic =====
public static class PasswordHasher
{
    // PBKDF2-HMAC-SHA256 at the OWASP-recommended iteration count, per-password random salt,
    // constant-time comparison. Stored format: "pbkdf2-sha256$<iterations>$<hex hash>".
    // Legacy salted-SHA-256 hashes (pre-hardening seed/persisted rows) still verify so an
    // existing PostgreSQL snapshot keeps working; they are upgraded on next password change.
    // A dedicated identity provider remains the production recommendation (see docs/security.md).
    public const int Iterations = 210_000;
    private const string Prefix = "pbkdf2-sha256$";

    public static (string Salt, string Hash) Hash(string password)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, Iterations, HashAlgorithmName.SHA256, 32);
        return (Convert.ToHexString(salt), $"{Prefix}{Iterations}${Convert.ToHexString(hash)}");
    }

    public static bool Verify(string salt, string expected, string password)
    {
        if (string.IsNullOrEmpty(expected) || string.IsNullOrEmpty(salt)) return false;
        string computed;
        if (expected.StartsWith(Prefix, StringComparison.Ordinal))
        {
            var parts = expected.Split('$');
            if (parts.Length != 3 || !int.TryParse(parts[1], out var iterations) || iterations <= 0) return false;
            byte[] saltBytes;
            try { saltBytes = Convert.FromHexString(salt); } catch (FormatException) { return false; }
            var hash = Rfc2898DeriveBytes.Pbkdf2(password, saltBytes, iterations, HashAlgorithmName.SHA256, 32);
            computed = $"{Prefix}{iterations}${Convert.ToHexString(hash)}";
        }
        else
        {
            computed = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes($"{salt}:{password}")));
        }
        var expectedBytes = Encoding.UTF8.GetBytes(expected);
        var computedBytes = Encoding.UTF8.GetBytes(computed);
        return expectedBytes.Length == computedBytes.Length &&
               CryptographicOperations.FixedTimeEquals(expectedBytes, computedBytes);
    }
}

public static class TokenGenerator
{
    // 256-bit URL-safe bearer/reset tokens from the OS CSPRNG (never Guid).
    public static string NewToken() =>
        Convert.ToBase64String(RandomNumberGenerator.GetBytes(32)).TrimEnd('=').Replace('+', '-').Replace('/', '_');
    // Reset tokens are stored only as this hash, so a database leak does not leak usable tokens.
    public static string HashToken(string token) =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));
}

public sealed class SrsService
{
    // SM-2 (Wozniak): quality 0..5; below 3 resets repetitions and interval to 1 day.
    public SrsCard Grade(SrsCard card, int quality, DateTimeOffset now)
    {
        quality = Math.Clamp(quality, 0, 5);
        if (quality < 3)
        {
            card.Repetitions = 0;
            card.IntervalDays = 1;
            card.Lapses++;
        }
        else
        {
            card.IntervalDays = card.Repetitions switch
            {
                0 => 1,
                1 => 6,
                _ => Math.Max(1, (int)Math.Round(card.IntervalDays * card.EaseFactor)),
            };
            card.Repetitions++;
        }
        // Ease factor update from the original SM-2 formula, floored at 1.3.
        card.EaseFactor = Math.Max(VerbalyxConstants.MinEaseFactor,
            card.EaseFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
        card.LastReviewedUtc = now;
        card.DueUtc = now.AddDays(card.IntervalDays);
        return card;
    }
    public string Maturity(SrsCard card) => card.IntervalDays >= 21 ? "mature" : card.Repetitions == 0 ? "new" : "young";
}

public sealed class ScoringService
{
    public (AnswerRecord[] Answers, int ScorePercent, int Points, bool Passed) Score(
        IEnumerable<(Exercise Exercise, string Given)> inputs)
    {
        var answers = new List<AnswerRecord>();
        var points = 0; var max = 0;
        foreach (var (exercise, given) in inputs)
        {
            var correct = Validators.AnswersMatch(given, exercise.CorrectAnswer);
            var earned = correct ? exercise.Points : 0;
            points += earned; max += exercise.Points;
            answers.Add(new AnswerRecord { ExerciseId = exercise.Id, Given = given, Correct = correct, Points = earned });
        }
        var percent = max == 0 ? 0 : (int)Math.Round(100.0 * points / max);
        return (answers.ToArray(), percent, points, percent >= VerbalyxConstants.PassPercent);
    }
    public int LessonXp(Lesson lesson, int scorePercent, bool passed) =>
        passed ? lesson.XpReward + (scorePercent == 100 ? 5 : 0) : Math.Max(1, lesson.XpReward / 5);
}

public sealed class PlacementService
{
    public string LevelFor(int scorePercent) => scorePercent switch
    {
        < 20 => "A1", < 40 => "A2", < 60 => "B1", < 80 => "B2", < 95 => "C1", _ => "C2",
    };
    public string Recommendation(string level) => level switch
    {
        "A1" => "Start with Foundations A1, greetings and core vocab.",
        "A2" => "Start at A2 units; review A1 grammar quickly.",
        "B1" => "Start at B1; focus on conversation and past tenses.",
        "B2" => "Start at B2; focus on nuance, idioms and listening speed.",
        _ => "Advanced track: native media, debates and writing feedback.",
    };
}

public sealed class DuelService
{
    // Deterministic CPU: skill is percent chance the CPU answers a round correctly, seeded by duel+round
    // so results are reproducible and server-authoritative (client cannot claim a win).
    public bool CpuAnswersCorrectly(string duelId, int roundIndex, int cpuSkill)
    {
        var hash = SHA256.HashData(Encoding.UTF8.GetBytes($"{duelId}:{roundIndex}"));
        var roll = hash[0] % 100;
        return roll < Math.Clamp(cpuSkill, 0, 100);
    }
    public string? Winner(Duel duel) =>
        duel.PlayerOneScore == duel.PlayerTwoScore ? null
        : duel.PlayerOneScore > duel.PlayerTwoScore ? duel.PlayerOneId : duel.PlayerTwoId;
    public int DuelXp(bool won, bool draw) => won ? 25 : draw ? 10 : 5;
}

public sealed class ProgressService(IVerbalyxStore store)
{
    public void AwardXp(UserAccount user, int amount, string reason)
    {
        if (amount == 0) return;
        user.Xp = Math.Max(0, user.Xp + amount);
        store.XpEvents.Add(new XpEvent { UserId = user.Id, Amount = amount, Reason = reason });
        TouchStreak(user);
        EvaluateAchievements(user);
    }
    public void TouchStreak(UserAccount user)
    {
        var today = DateTimeOffset.UtcNow.Date;
        var last = user.LastActiveUtc?.Date;
        if (last == today) return;
        user.StreakDays = last == today.AddDays(-1) ? user.StreakDays + 1 : 1;
        user.LastActiveUtc = DateTimeOffset.UtcNow;
    }
    public string LeagueFor(int xp) => xp switch
    {
        < 200 => "Bronze", < 500 => "Silver", < 1000 => "Gold", < 2000 => "Sapphire", < 4000 => "Ruby", _ => "Diamond",
    };
    public int LevelFor(int xp) => (int)Math.Floor(Math.Sqrt(Math.Max(0, xp) / 100.0)) + 1;
    public void BumpQuest(UserAccount user, string questId, int amount)
    {
        var quest = store.Quests.FirstOrDefault(q => q.Id == questId);
        if (quest is null) return;
        var period = quest.Kind == "weekly"
            ? $"{DateTimeOffset.UtcNow:yyyy}-W{System.Globalization.ISOWeek.GetWeekOfYear(DateTimeOffset.UtcNow.DateTime):00}"
            : DateTimeOffset.UtcNow.ToString("yyyy-MM-dd");
        var progress = store.QuestProgress.FirstOrDefault(p => p.UserId == user.Id && p.QuestId == questId && p.PeriodKey == period);
        if (progress is null)
        {
            progress = new QuestProgress { UserId = user.Id, QuestId = questId, PeriodKey = period };
            store.QuestProgress.Add(progress);
        }
        progress.Progress += amount;
    }
    public Dictionary<string, int> Metrics(UserAccount user) => new()
    {
        ["lessons"] = store.Attempts.Count(a => a.UserId == user.Id && a.Passed),
        ["xp"] = user.Xp,
        ["streak"] = user.StreakDays,
        ["duelWins"] = store.Duels.Count(d => d.WinnerId == user.Id),
        ["cards"] = store.SrsCards.Count(c => c.UserId == user.Id),
    };
    public void EvaluateAchievements(UserAccount user)
    {
        var metrics = Metrics(user);
        foreach (var achievement in store.Achievements)
        {
            if (metrics.GetValueOrDefault(achievement.Metric) >= achievement.Threshold &&
                !store.AchievementUnlocks.Any(u => u.UserId == user.Id && u.AchievementId == achievement.Id))
                store.AchievementUnlocks.Add(new AchievementUnlock { UserId = user.Id, AchievementId = achievement.Id });
        }
    }
}

public sealed class AnalyticsService(IVerbalyxStore store)
{
    public object Overview(UserAccount user)
    {
        var attempts = store.Attempts.Where(a => a.UserId == user.Id).ToArray();
        return new
        {
            userId = user.Id, xp = user.Xp, streakDays = user.StreakDays,
            lessonsAttempted = attempts.Length, lessonsPassed = attempts.Count(a => a.Passed),
            averageScorePercent = attempts.Length == 0 ? 0 : (int)Math.Round(attempts.Average(a => a.ScorePercent)),
            reviewCards = store.SrsCards.Count(c => c.UserId == user.Id),
            cardsDue = store.SrsCards.Count(c => c.UserId == user.Id && c.DueUtc <= DateTimeOffset.UtcNow),
            duelsPlayed = store.Duels.Count(d => d.PlayerOneId == user.Id),
            duelsWon = store.Duels.Count(d => d.WinnerId == user.Id),
            mistakesOpen = store.Mistakes.Count(m => m.UserId == user.Id && !m.Resolved),
            demoSeed = user.IsDemoSeed,
        };
    }
    public object[] DailyActivity(UserAccount user, int days)
    {
        var since = DateTimeOffset.UtcNow.Date.AddDays(-(days - 1));
        return Enumerable.Range(0, days).Select(offset =>
        {
            var day = since.AddDays(offset);
            var xp = store.XpEvents.Where(e => e.UserId == user.Id && e.CreatedUtc.Date == day).Sum(e => e.Amount);
            var lessons = store.Attempts.Count(a => a.UserId == user.Id && a.CreatedUtc.Date == day);
            return (object)new { date = day.ToString("yyyy-MM-dd"), xp, lessons };
        }).ToArray();
    }
}
