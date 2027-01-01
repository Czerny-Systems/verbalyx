// Purpose: Unit tests for SM-2 SRS, scoring, placement, duels, validation, progress and seed data.
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Services;
using Verbalyx.Api.Validation;
using Xunit;
namespace Verbalyx.Api.Tests;

// ===== Core Logic =====
public class SrsTests
{
    private readonly SrsService _srs = new();
    private static readonly DateTimeOffset Now = new(2026, 12, 31, 12, 0, 0, TimeSpan.Zero);

    [Fact] public void FirstGoodReviewSchedulesOneDay()
    {
        var card = _srs.Grade(new SrsCard(), 4, Now);
        Assert.Equal(1, card.IntervalDays); Assert.Equal(1, card.Repetitions); Assert.Equal(Now.AddDays(1), card.DueUtc);
    }
    [Fact] public void SecondGoodReviewSchedulesSixDays()
    {
        var card = new SrsCard();
        _srs.Grade(card, 4, Now); _srs.Grade(card, 4, Now.AddDays(1));
        Assert.Equal(6, card.IntervalDays); Assert.Equal(2, card.Repetitions);
    }
    [Fact] public void ThirdReviewMultipliesByEaseFactor()
    {
        var card = new SrsCard();
        _srs.Grade(card, 5, Now); _srs.Grade(card, 5, Now); _srs.Grade(card, 5, Now);
        Assert.True(card.IntervalDays >= 15); Assert.Equal(3, card.Repetitions);
    }
    [Fact] public void FailedReviewResetsAndCountsLapse()
    {
        var card = new SrsCard { Repetitions = 4, IntervalDays = 30 };
        _srs.Grade(card, 1, Now);
        Assert.Equal(0, card.Repetitions); Assert.Equal(1, card.IntervalDays); Assert.Equal(1, card.Lapses);
    }
    [Theory] [InlineData(0)] [InlineData(1)] [InlineData(2)]
    public void LowQualityAlwaysResets(int quality)
    {
        var card = _srs.Grade(new SrsCard { Repetitions = 3, IntervalDays = 20 }, quality, Now);
        Assert.Equal(0, card.Repetitions); Assert.Equal(1, card.IntervalDays);
    }
    [Fact] public void EaseFactorNeverDropsBelowFloor()
    {
        var card = new SrsCard();
        for (var i = 0; i < 20; i++) _srs.Grade(card, 0, Now);
        Assert.True(card.EaseFactor >= 1.3);
    }
    [Fact] public void PerfectQualityRaisesEaseFactor()
    {
        var card = _srs.Grade(new SrsCard(), 5, Now);
        Assert.True(card.EaseFactor > 2.5);
    }
    [Fact] public void QualityIsClamped()
    {
        var card = _srs.Grade(new SrsCard(), 99, Now);
        Assert.Equal(1, card.Repetitions);
    }
    [Theory]
    [InlineData(0, "new")] [InlineData(1, "young")] [InlineData(21, "mature")] [InlineData(60, "mature")]
    public void MaturityBands(int interval, string expected) =>
        Assert.Equal(expected, _srs.Maturity(new SrsCard { IntervalDays = interval, Repetitions = interval == 0 ? 0 : 2 }));
}

public class ScoringTests
{
    private readonly ScoringService _scoring = new();
    private static Exercise Ex(string id, string answer, int points = 10) =>
        new() { Id = id, CorrectAnswer = answer, Points = points };

    [Fact] public void AllCorrectScores100AndPasses()
    {
        var (_, percent, points, passed) = _scoring.Score([(Ex("a", "hola"), "hola"), (Ex("b", "gracias"), "gracias")]);
        Assert.Equal(100, percent); Assert.Equal(20, points); Assert.True(passed);
    }
    [Fact] public void AnswersAreCaseAndPunctuationInsensitive()
    {
        var (_, percent, _, _) = _scoring.Score([(Ex("a", "hello"), "  Hello! ")]);
        Assert.Equal(100, percent);
    }
    [Fact] public void HalfCorrectFailsBelowPassMark()
    {
        var (_, percent, _, passed) = _scoring.Score([(Ex("a", "hola"), "hola"), (Ex("b", "gracias"), "adios")]);
        Assert.Equal(50, percent); Assert.False(passed);
    }
    [Fact] public void WeightedPointsDrivePercent()
    {
        var (_, percent, points, _) = _scoring.Score([(Ex("a", "x", 30), "x"), (Ex("b", "y", 10), "z")]);
        Assert.Equal(75, percent); Assert.Equal(30, points);
    }
    [Fact] public void EmptyAttemptScoresZero()
    {
        var (_, percent, _, passed) = _scoring.Score([]);
        Assert.Equal(0, percent); Assert.False(passed);
    }
    [Fact] public void PerfectLessonEarnsBonusXp()
    {
        var lesson = new Lesson { XpReward = 10 };
        Assert.Equal(15, _scoring.LessonXp(lesson, 100, true));
        Assert.Equal(10, _scoring.LessonXp(lesson, 80, true));
        Assert.True(_scoring.LessonXp(lesson, 20, false) >= 1);
    }
}

public class PlacementTests
{
    private readonly PlacementService _placement = new();
    [Theory]
    [InlineData(0, "A1")] [InlineData(19, "A1")] [InlineData(20, "A2")] [InlineData(45, "B1")]
    [InlineData(65, "B2")] [InlineData(85, "C1")] [InlineData(100, "C2")]
    public void LevelBands(int score, string level) => Assert.Equal(level, _placement.LevelFor(score));
    [Fact] public void EveryLevelHasRecommendation()
    {
        foreach (var level in new[] { "A1", "A2", "B1", "B2", "C1", "C2" })
            Assert.False(string.IsNullOrWhiteSpace(_placement.Recommendation(level)));
    }
}

public class DuelTests
{
    private readonly DuelService _duels = new();
    [Fact] public void CpuSkillZeroNeverAnswersCorrectly()
    {
        for (var round = 0; round < 50; round++) Assert.False(_duels.CpuAnswersCorrectly("duel-1", round, 0));
    }
    [Fact] public void CpuSkillHundredAlwaysAnswersCorrectly()
    {
        for (var round = 0; round < 50; round++) Assert.True(_duels.CpuAnswersCorrectly("duel-1", round, 100));
    }
    [Fact] public void CpuOutcomeIsDeterministic()
    {
        Assert.Equal(_duels.CpuAnswersCorrectly("abc", 3, 50), _duels.CpuAnswersCorrectly("abc", 3, 50));
    }
    [Fact] public void HigherScoreWinsAndTieDraws()
    {
        Assert.Equal("p1", _duels.Winner(new Duel { PlayerOneId = "p1", PlayerTwoId = "cpu", PlayerOneScore = 30, PlayerTwoScore = 10 }));
        Assert.Equal("cpu", _duels.Winner(new Duel { PlayerOneId = "p1", PlayerTwoId = "cpu", PlayerOneScore = 10, PlayerTwoScore = 30 }));
        Assert.Null(_duels.Winner(new Duel { PlayerOneId = "p1", PlayerTwoId = "cpu", PlayerOneScore = 20, PlayerTwoScore = 20 }));
    }
    [Fact] public void DuelXpRewardsWinOverDrawOverLoss()
    {
        Assert.True(_duels.DuelXp(true, false) > _duels.DuelXp(false, true));
        Assert.True(_duels.DuelXp(false, true) > _duels.DuelXp(false, false));
    }
}

public class ValidationTests
{
    [Theory] [InlineData("a@b.co", true)] [InlineData("nope", false)] [InlineData("", false)] [InlineData(null, false)]
    public void EmailValidation(string? email, bool valid) => Assert.Equal(valid, Validators.Email(email).Count == 0);
    [Theory] [InlineData("short", false)] [InlineData("long-enough", true)] [InlineData("", false)]
    public void PasswordValidation(string password, bool valid) => Assert.Equal(valid, Validators.Password(password).Count == 0);
    [Theory] [InlineData("es", true)] [InlineData("pt-BR", true)] [InlineData("ES", false)] [InlineData("spanish", false)]
    public void LanguageCodeValidation(string code, bool valid) => Assert.Equal(valid, Validators.LanguageCode(code).Count == 0);
    [Theory] [InlineData(-1, false)] [InlineData(0, true)] [InlineData(5, true)] [InlineData(6, false)]
    public void QualityValidation(int quality, bool valid) => Assert.Equal(valid, Validators.Quality(quality).Count == 0);
    [Theory] [InlineData("cpu", true)] [InlineData("pass-and-play", true)] [InlineData("online", false)]
    public void DuelModeValidation(string mode, bool valid) => Assert.Equal(valid, Validators.DuelMode(mode).Count == 0);
    [Fact] public void PagingIsClamped()
    {
        Assert.Equal((1, 20), Validators.Paging(null, null));
        Assert.Equal((1, 100), Validators.Paging(0, 500));
        Assert.Equal((3, 10), Validators.Paging(3, 10));
    }
    [Fact] public void AnswerNormalization()
    {
        Assert.True(Validators.AnswersMatch("  Hola! ", "hola"));
        Assert.False(Validators.AnswersMatch("adios", "hola"));
    }
}

public class ProgressAndSeedTests
{
    [Fact] public void SeedHasEightLabelledDemoLanguages()
    {
        var store = new InMemoryVerbalyxStore();
        Assert.Equal(8, store.Languages.Count);
        Assert.All(store.Languages, l => Assert.True(l.IsDemoSeed));
        Assert.Contains(store.Languages, l => l.Code == "ar" && l.Direction == "rtl");
    }
    [Fact] public void SeedHasRepresentativeContentPerLanguage()
    {
        var store = new InMemoryVerbalyxStore();
        foreach (var language in store.Languages)
        {
            Assert.True(store.Vocab.Count(v => v.LanguageCode == language.Code) >= 8, language.Code);
            Assert.True(store.Lessons.Count(l => l.LanguageCode == language.Code) >= 4, language.Code);
            Assert.True(store.Courses.Any(c => c.LanguageCode == language.Code), language.Code);
            Assert.True(store.ScriptCharacters.Any(c => c.LanguageCode == language.Code), language.Code);
        }
    }
    [Fact] public void DemoUsersAreLabelledDemoSeed()
    {
        var store = new InMemoryVerbalyxStore();
        Assert.All(store.Users, u => Assert.True(u.IsDemoSeed));
        Assert.Contains(store.Users, u => u.Id == "demo-learner");
        Assert.Contains(store.Users, u => u.Role == "admin");
    }
    [Fact] public void DemoPasswordVerifies()
    {
        var store = new InMemoryVerbalyxStore();
        var demo = store.Users.First(u => u.Id == "demo-learner");
        Assert.True(PasswordHasher.Verify(demo.Salt, demo.PasswordHash, "demo-password"));
        Assert.False(PasswordHasher.Verify(demo.Salt, demo.PasswordHash, "wrong-password"));
    }
    [Fact] public void ExercisesNeverLeakIntoSeedWithoutAnswers()
    {
        var store = new InMemoryVerbalyxStore();
        Assert.All(store.Exercises, e => Assert.False(string.IsNullOrWhiteSpace(e.CorrectAnswer)));
        Assert.All(store.Lessons, l => Assert.Contains(store.Exercises, e => e.LessonId == l.Id));
    }
    [Theory]
    [InlineData(0, "Bronze")] [InlineData(250, "Silver")] [InlineData(600, "Gold")]
    [InlineData(1500, "Sapphire")] [InlineData(2500, "Ruby")] [InlineData(5000, "Diamond")]
    public void LeagueBands(int xp, string league)
    {
        var progress = new ProgressService(new InMemoryVerbalyxStore());
        Assert.Equal(league, progress.LeagueFor(xp));
    }
    [Fact] public void AwardXpRecordsEventAndStreak()
    {
        var store = new InMemoryVerbalyxStore();
        var progress = new ProgressService(store);
        var user = new UserAccount { Id = "u1", Xp = 0 };
        store.Users.Add(user);
        progress.AwardXp(user, 40, "test");
        Assert.Equal(40, user.Xp);
        Assert.Contains(store.XpEvents, e => e.UserId == "u1" && e.Amount == 40);
        Assert.Equal(1, user.StreakDays);
    }
    [Fact] public void AchievementUnlocksAtThresholdOnce()
    {
        var store = new InMemoryVerbalyxStore();
        var progress = new ProgressService(store);
        var user = store.Users.First(u => u.Id == "demo-learner");
        user.Xp = 600;
        progress.EvaluateAchievements(user);
        progress.EvaluateAchievements(user);
        Assert.Single(store.AchievementUnlocks, u => u.UserId == user.Id && u.AchievementId == "xp-500");
    }
    [Fact] public void QuestProgressAccumulates()
    {
        var store = new InMemoryVerbalyxStore();
        var progress = new ProgressService(store);
        var user = store.Users.First(u => u.Id == "demo-learner");
        progress.BumpQuest(user, "daily-review", 2);
        progress.BumpQuest(user, "daily-review", 3);
        var entry = store.QuestProgress.Single(p => p.UserId == user.Id && p.QuestId == "daily-review");
        Assert.Equal(5, entry.Progress);
    }
    [Fact] public void AnalyticsOverviewCountsAttempts()
    {
        var store = new InMemoryVerbalyxStore();
        var analytics = new AnalyticsService(store);
        var user = store.Users.First(u => u.Id == "demo-learner");
        store.Attempts.Add(new LessonAttempt { UserId = user.Id, LessonId = "es-l1", ScorePercent = 100, Passed = true });
        var overview = analytics.Overview(user).ToString();
        Assert.Contains("lessonsPassed = 1", overview);
    }
}

public class AuthHardeningTests
{
    [Fact] public void PasswordHashIsPbkdf2AndVerifies()
    {
        var (salt, hash) = PasswordHasher.Hash("correct horse battery");
        Assert.StartsWith("pbkdf2-sha256$210000$", hash);
        Assert.True(PasswordHasher.Verify(salt, hash, "correct horse battery"));
        Assert.False(PasswordHasher.Verify(salt, hash, "wrong horse"));
    }
    [Fact] public void LegacySaltedSha256HashStillVerifies()
    {
        // Pre-hardening persisted rows must keep working after the PBKDF2 upgrade.
        var salt = "0123456789ABCDEF";
        var legacy = Convert.ToHexString(System.Security.Cryptography.SHA256.HashData(
            System.Text.Encoding.UTF8.GetBytes($"{salt}:demo-password")));
        Assert.True(PasswordHasher.Verify(salt, legacy, "demo-password"));
        Assert.False(PasswordHasher.Verify(salt, legacy, "nope-nope"));
    }
    [Fact] public void MalformedHashNeverVerifies()
    {
        Assert.False(PasswordHasher.Verify("zz", "pbkdf2-sha256$abc$00", "whatever1"));
        Assert.False(PasswordHasher.Verify("", "", "whatever1"));
    }
    [Fact] public void TokensAreLongUniqueAndHashDeterministically()
    {
        var a = TokenGenerator.NewToken(); var b = TokenGenerator.NewToken();
        Assert.True(a.Length >= 40); Assert.NotEqual(a, b);
        Assert.Equal(TokenGenerator.HashToken(a), TokenGenerator.HashToken(a));
        Assert.NotEqual(a, TokenGenerator.HashToken(a));
    }
}

public class PostgresConnectionStringTests
{
    [Fact] public void KeywordStringPassesThrough()
    {
        const string raw = "Host=db;Port=5432;Database=verbalyx;Username=u;Password=p";
        Assert.Equal(raw, PostgresVerbalyxStore.NormalizeConnectionString(raw));
    }
    [Fact] public void DatabaseUrlUriIsConverted()
    {
        var converted = PostgresVerbalyxStore.NormalizeConnectionString(
            "postgres://verbalyx:s3cret%21@db.example.com:6543/verbalyx?sslmode=require");
        Assert.Contains("Host=db.example.com", converted);
        Assert.Contains("Port=6543", converted);
        Assert.Contains("Database=verbalyx", converted);
        Assert.Contains("Username=verbalyx", converted);
        Assert.Contains("Password=s3cret!", converted);
        Assert.Contains("SSL Mode=Require", converted);
    }
    [Fact] public void DemoStoreIsLabelledDemoAndPersistIsNoOp()
    {
        var store = new InMemoryVerbalyxStore();
        Assert.True(store.IsDemo);
        store.Persist(); // must not throw
    }
}

public class DuelAnswerEngineTests
{
    [Fact] public void AnswerAdvancesRoundAndFinishesDuel()
    {
        var store = new InMemoryVerbalyxStore();
        var user = store.Users.First(u => u.Id == "demo-learner");
        var exercise = store.Exercises.First(e => e.LessonId.StartsWith("es-"));
        var duel = new Duel { LanguageCode = "es", PlayerOneId = user.Id, ExerciseIds = [exercise.Id] };
        store.Duels.Add(duel);
        var (status, payload, error) = DuelAnswerService.Answer(
            store, new DuelService(), new ProgressService(store), user, duel.Id, exercise.CorrectAnswer, null, "k1");
        Assert.Equal(200, status); Assert.Null(error); Assert.NotNull(payload);
        Assert.Equal("finished", duel.Status);
        Assert.True(duel.PlayerOneScore > 0);
        // Idempotent replay of the same key cannot double-score, even after finish it errors cleanly.
        var (status2, _, error2) = DuelAnswerService.Answer(
            store, new DuelService(), new ProgressService(store), user, duel.Id, exercise.CorrectAnswer, null, "k1");
        Assert.Equal(409, status2); Assert.NotNull(error2);
    }
    [Fact] public void UnknownDuelIs404()
    {
        var store = new InMemoryVerbalyxStore();
        var user = store.Users.First(u => u.Id == "demo-learner");
        var (status, _, error) = DuelAnswerService.Answer(
            store, new DuelService(), new ProgressService(store), user, "missing", "hola", null, null);
        Assert.Equal(404, status); Assert.Equal("Duel not found", error);
    }
}
