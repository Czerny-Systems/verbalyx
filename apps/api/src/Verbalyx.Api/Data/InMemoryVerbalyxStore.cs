// Purpose: Seeded demo store (labelled demo data, not real users/content claims).
// PostgreSQL-ready: swap via IVerbalyxStore when ConnectionStrings:VerbalyxPostgres is configured.
using Verbalyx.Api.Domain;
namespace Verbalyx.Api.Data;

// ===== Core Logic =====
public sealed class InMemoryVerbalyxStore : IVerbalyxStore
{
    public string ProviderName => "SeededDemo (in-memory demo seed; set ConnectionStrings:VerbalyxPostgres or DATABASE_URL for PostgreSQL)";
    public bool IsDemo => true;
    public void Persist() { /* In-memory demo store: nothing to write through. */ }
    public object Gate { get; } = new();
    public List<UserAccount> Users { get; } = []; public List<Session> Sessions { get; } = []; public List<PasswordResetToken> PasswordResetTokens { get; } = [];
    public List<LanguageInfo> Languages { get; } = []; public List<Course> Courses { get; } = []; public List<Unit> Units { get; } = [];
    public List<Lesson> Lessons { get; } = []; public List<Exercise> Exercises { get; } = []; public List<VocabEntry> Vocab { get; } = [];
    public List<Phrase> Phrases { get; } = []; public List<GrammarTopic> Grammar { get; } = []; public List<Dialogue> Dialogues { get; } = [];
    public List<Story> Stories { get; } = []; public List<CultureNote> Culture { get; } = []; public List<ScriptCharacter> ScriptCharacters { get; } = [];
    public List<Enrollment> Enrollments { get; } = []; public List<LessonAttempt> Attempts { get; } = []; public List<SrsCard> SrsCards { get; } = [];
    public List<PlacementSession> Placements { get; } = []; public List<Quest> Quests { get; } = []; public List<QuestProgress> QuestProgress { get; } = [];
    public List<Achievement> Achievements { get; } = []; public List<AchievementUnlock> AchievementUnlocks { get; } = [];
    public List<Duel> Duels { get; } = []; public List<Championship> Championships { get; } = []; public List<Mistake> Mistakes { get; } = [];
    public List<Bookmark> Bookmarks { get; } = []; public List<Note> Notes { get; } = []; public List<ScriptProgress> ScriptProgress { get; } = [];
    public List<XpEvent> XpEvents { get; } = []; public List<AuditEntry> Audit { get; } = []; public List<ImportJob> Imports { get; } = [];
    public List<SearchHistoryEntry> SearchHistory { get; } = []; public List<CultureCompletion> CultureCompletions { get; } = [];
    public Dictionary<string, string> Idempotency { get; } = new();
    public InMemoryVerbalyxStore() => SeedData.Seed(this);
    public void AuditLog(string actorId, string action, string entity, string entityId, string detail = "") =>
        Audit.Add(new AuditEntry { ActorId = actorId, Action = action, Entity = entity, EntityId = entityId, Detail = detail });
}
