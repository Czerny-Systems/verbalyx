// Purpose: Persistence abstraction. The seeded demo store ships when no PostgreSQL connection
// string is configured; PostgresVerbalyxStore (canonical store per the Czerny Systems rulebook)
// replaces it behind this interface without endpoint changes.
// Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
using Verbalyx.Api.Domain;
namespace Verbalyx.Api.Data;

// ===== Types / Interfaces =====
public interface IVerbalyxStore
{
    // Honest provider label surfaced by /api/v1/health and /api/v1/meta.
    string ProviderName { get; }
    // True only for the seeded in-memory demo store. Demo-only affordances (for example returning
    // a password-reset token in the response because no email provider is wired) key off this.
    bool IsDemo { get; }
    object Gate { get; }
    // Write-through hook invoked after every successful mutating request (see Program.cs).
    // No-op for the in-memory demo store; the PostgreSQL store upserts JSONB collection snapshots.
    void Persist();
    List<UserAccount> Users { get; } List<Session> Sessions { get; } List<PasswordResetToken> PasswordResetTokens { get; }
    List<LanguageInfo> Languages { get; } List<Course> Courses { get; } List<Unit> Units { get; }
    List<Lesson> Lessons { get; } List<Exercise> Exercises { get; } List<VocabEntry> Vocab { get; }
    List<Phrase> Phrases { get; } List<GrammarTopic> Grammar { get; } List<Dialogue> Dialogues { get; }
    List<Story> Stories { get; } List<CultureNote> Culture { get; } List<ScriptCharacter> ScriptCharacters { get; }
    List<Enrollment> Enrollments { get; } List<LessonAttempt> Attempts { get; } List<SrsCard> SrsCards { get; }
    List<PlacementSession> Placements { get; } List<Quest> Quests { get; } List<QuestProgress> QuestProgress { get; }
    List<Achievement> Achievements { get; } List<AchievementUnlock> AchievementUnlocks { get; }
    List<Duel> Duels { get; } List<Championship> Championships { get; } List<Mistake> Mistakes { get; }
    List<Bookmark> Bookmarks { get; } List<Note> Notes { get; } List<ScriptProgress> ScriptProgress { get; }
    List<XpEvent> XpEvents { get; } List<AuditEntry> Audit { get; } List<ImportJob> Imports { get; }
    List<SearchHistoryEntry> SearchHistory { get; } List<CultureCompletion> CultureCompletions { get; }
    Dictionary<string, string> Idempotency { get; }
    void AuditLog(string actorId, string action, string entity, string entityId, string detail = "");
}
