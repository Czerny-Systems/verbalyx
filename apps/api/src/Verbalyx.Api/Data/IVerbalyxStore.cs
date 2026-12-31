// Purpose: Persistence abstraction. Seeded demo store ships by default; a PostgreSQL implementation
// (canonical store per Czerny Systems rulebook) can replace it behind this interface without endpoint changes.
using Verbalyx.Api.Domain;
namespace Verbalyx.Api.Data;

// ===== Types / Interfaces =====
public interface IVerbalyxStore
{
    string ProviderName { get; }
    object Gate { get; }
    List<UserAccount> Users { get; } List<Session> Sessions { get; }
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
