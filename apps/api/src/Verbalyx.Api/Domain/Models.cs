// Purpose: Domain entities for Verbalyx. Backend is the source of truth for scoring, SRS, XP and duels.
namespace Verbalyx.Api.Domain;

// ===== Types / Interfaces =====
public sealed class UserAccount
{
    public string Id { get; set; } = Guid.NewGuid().ToString("n");
    public string Email { get; set; } = "";
    public string DisplayName { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public string Salt { get; set; } = "";
    public string Role { get; set; } = "learner"; // learner | admin
    public bool IsDemoSeed { get; set; }
    public int Xp { get; set; }
    public int Gems { get; set; } = 50;
    public int StreakDays { get; set; }
    public int StreakFreezes { get; set; } = 1;
    public DateTimeOffset? LastActiveUtc { get; set; }
    public string? NativeLanguage { get; set; } = "en";
    public string? Goal { get; set; }
    public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow;
}
public sealed class Session { public string Token { get; set; } = ""; public string UserId { get; set; } = ""; public DateTimeOffset ExpiresUtc { get; set; } public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
// Password-reset tokens are stored only as SHA-256 hashes, expire quickly and are single-use.
public sealed class PasswordResetToken { public string TokenHash { get; set; } = ""; public string UserId { get; set; } = ""; public DateTimeOffset ExpiresUtc { get; set; } public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; public DateTimeOffset? UsedUtc { get; set; } }
public sealed class LanguageInfo
{
    public string Code { get; set; } = ""; public string Name { get; set; } = ""; public string NativeName { get; set; } = "";
    public string Script { get; set; } = ""; public string Direction { get; set; } = "ltr"; public string FlagEmoji { get; set; } = "";
    public string Family { get; set; } = ""; public int SpeakersMillions { get; set; } public string DifficultyForEnglish { get; set; } = "";
    public string[] CefrLevels { get; set; } = ["A1", "A2", "B1", "B2", "C1"];
    public bool IsDemoSeed { get; set; } = true;
}
public sealed class Course { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Title { get; set; } = ""; public string Description { get; set; } = ""; public string CefrLevel { get; set; } = "A1"; public int Order { get; set; } public bool IsDemoSeed { get; set; } = true; }
public sealed class Unit { public string Id { get; set; } = ""; public string CourseId { get; set; } = ""; public string Title { get; set; } = ""; public string Theme { get; set; } = ""; public int Order { get; set; } }
public sealed class Lesson { public string Id { get; set; } = ""; public string UnitId { get; set; } = ""; public string CourseId { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Title { get; set; } = ""; public string Kind { get; set; } = "vocab"; public int Order { get; set; } public int XpReward { get; set; } = 10; public string[] VocabIds { get; set; } = []; }
public sealed class Exercise { public string Id { get; set; } = ""; public string LessonId { get; set; } = ""; public string Kind { get; set; } = "multiple-choice"; public string Prompt { get; set; } = ""; public string[] Choices { get; set; } = []; public string CorrectAnswer { get; set; } = ""; public string Explanation { get; set; } = ""; public int Points { get; set; } = 10; }
public sealed class VocabEntry { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Term { get; set; } = ""; public string Translation { get; set; } = ""; public string Transliteration { get; set; } = ""; public string PartOfSpeech { get; set; } = "noun"; public string Example { get; set; } = ""; public string ExampleTranslation { get; set; } = ""; public string CefrLevel { get; set; } = "A1"; public string[] Tags { get; set; } = []; public bool IsDemoSeed { get; set; } = true; }
public sealed class Phrase { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Text { get; set; } = ""; public string Translation { get; set; } = ""; public string Situation { get; set; } = ""; public string Register { get; set; } = "neutral"; }
public sealed class GrammarTopic { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Title { get; set; } = ""; public string Explanation { get; set; } = ""; public string[] Examples { get; set; } = []; public string CefrLevel { get; set; } = "A1"; }
public sealed class Dialogue { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Title { get; set; } = ""; public string Setting { get; set; } = ""; public DialogueLine[] Lines { get; set; } = []; }
public sealed class DialogueLine { public string Speaker { get; set; } = ""; public string Text { get; set; } = ""; public string Translation { get; set; } = ""; }
public sealed class Story { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Title { get; set; } = ""; public string CefrLevel { get; set; } = "A1"; public StoryChapter[] Chapters { get; set; } = []; }
public sealed class StoryChapter { public int Order { get; set; } public string Title { get; set; } = ""; public string Body { get; set; } = ""; public string Translation { get; set; } = ""; }
public sealed class CultureNote { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Title { get; set; } = ""; public string Body { get; set; } = ""; public string Category { get; set; } = "customs"; public string QuizQuestion { get; set; } = ""; public string[] QuizChoices { get; set; } = []; public string QuizAnswer { get; set; } = ""; }
public sealed class ScriptCharacter { public string Id { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Character { get; set; } = ""; public string Sound { get; set; } = ""; public string Name { get; set; } = ""; public string ExampleWord { get; set; } = ""; }
public sealed class Enrollment { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public string CourseId { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Status { get; set; } = "active"; public double ProgressPercent { get; set; } public string? CurrentLessonId { get; set; } public DateTimeOffset EnrolledUtc { get; set; } = DateTimeOffset.UtcNow; public DateTimeOffset? CompletedUtc { get; set; } }
public sealed class AnswerRecord { public string ExerciseId { get; set; } = ""; public string Given { get; set; } = ""; public bool Correct { get; set; } public int Points { get; set; } }
public sealed class LessonAttempt { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public string LessonId { get; set; } = ""; public AnswerRecord[] Answers { get; set; } = []; public int ScorePercent { get; set; } public int XpEarned { get; set; } public bool Passed { get; set; } public int DurationSeconds { get; set; } public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class SrsCard
{
    public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public string VocabId { get; set; } = "";
    public double EaseFactor { get; set; } = 2.5; public int IntervalDays { get; set; } public int Repetitions { get; set; } public int Lapses { get; set; }
    public DateTimeOffset DueUtc { get; set; } = DateTimeOffset.UtcNow; public DateTimeOffset? LastReviewedUtc { get; set; }
}
public sealed class PlacementSession { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string[] ExerciseIds { get; set; } = []; public AnswerRecord[] Answers { get; set; } = []; public string Status { get; set; } = "in-progress"; public string? ResultLevel { get; set; } public int ScorePercent { get; set; } public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class Quest { public string Id { get; set; } = ""; public string Title { get; set; } = ""; public string Kind { get; set; } = "daily"; public int Target { get; set; } public int XpReward { get; set; } public int GemReward { get; set; } }
public sealed class QuestProgress { public string UserId { get; set; } = ""; public string QuestId { get; set; } = ""; public string PeriodKey { get; set; } = ""; public int Progress { get; set; } public bool Claimed { get; set; } }
public sealed class Achievement { public string Id { get; set; } = ""; public string Title { get; set; } = ""; public string Description { get; set; } = ""; public string Metric { get; set; } = ""; public int Threshold { get; set; } public int XpReward { get; set; } }
public sealed class AchievementUnlock { public string UserId { get; set; } = ""; public string AchievementId { get; set; } = ""; public DateTimeOffset UnlockedUtc { get; set; } = DateTimeOffset.UtcNow; public bool Claimed { get; set; } }
public sealed class Duel
{
    public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string Mode { get; set; } = "cpu"; // cpu | pass-and-play | championship
    public string LanguageCode { get; set; } = ""; public string PlayerOneId { get; set; } = ""; public string PlayerTwoId { get; set; } = "cpu";
    public string PlayerTwoName { get; set; } = "CPU"; public int CpuSkill { get; set; } = 50;
    public string[] ExerciseIds { get; set; } = []; public int RoundIndex { get; set; } public int PlayerOneScore { get; set; } public int PlayerTwoScore { get; set; }
    public string Status { get; set; } = "active"; public string? WinnerId { get; set; } public string? ChampionshipId { get; set; }
    public List<string> AnsweredKeys { get; set; } = []; public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow;
}
public sealed class Championship { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string LanguageCode { get; set; } = ""; public string Title { get; set; } = ""; public string Status { get; set; } = "open"; public List<string> EntrantIds { get; set; } = []; public List<string> MatchIds { get; set; } = []; public string? ChampionId { get; set; } public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class Mistake { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string Prompt { get; set; } = ""; public string Given { get; set; } = ""; public string Correct { get; set; } = ""; public string Explanation { get; set; } = ""; public int ReviewCount { get; set; } public bool Resolved { get; set; } public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class Bookmark { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public string Kind { get; set; } = "vocab"; public string RefId { get; set; } = ""; public string Label { get; set; } = ""; public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class Note { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public string Title { get; set; } = ""; public string Body { get; set; } = ""; public string? LanguageCode { get; set; } public string[] Tags { get; set; } = []; public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; public DateTimeOffset UpdatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class ScriptProgress { public string UserId { get; set; } = ""; public string LanguageCode { get; set; } = ""; public string CharacterId { get; set; } = ""; public int Attempts { get; set; } public int Correct { get; set; } public DateTimeOffset UpdatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class XpEvent { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string UserId { get; set; } = ""; public int Amount { get; set; } public string Reason { get; set; } = ""; public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class AuditEntry { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string ActorId { get; set; } = ""; public string Action { get; set; } = ""; public string Entity { get; set; } = ""; public string EntityId { get; set; } = ""; public string Detail { get; set; } = ""; public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class ImportJob { public string Id { get; set; } = Guid.NewGuid().ToString("n"); public string Kind { get; set; } = ""; public int Received { get; set; } public int Imported { get; set; } public int Skipped { get; set; } public string Status { get; set; } = "completed"; public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class SearchHistoryEntry { public string UserId { get; set; } = ""; public string Query { get; set; } = ""; public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
public sealed class CultureCompletion { public string UserId { get; set; } = ""; public string CultureId { get; set; } = ""; public bool QuizCorrect { get; set; } public DateTimeOffset CreatedUtc { get; set; } = DateTimeOffset.UtcNow; }
