// Purpose: Request/response DTOs. Clients never set scores, XP, SRS intervals or duel outcomes.
namespace Verbalyx.Api.Dtos;

// ===== Types / Interfaces =====
public sealed record RegisterRequest(string Email, string DisplayName, string Password, string? NativeLanguage = "en");
public sealed record LoginRequest(string Email, string Password);
public sealed record RefreshRequest(string Token);
public sealed record UpdateProfileRequest(string? DisplayName, string? NativeLanguage, string? Goal);
public sealed record ChangePasswordRequest(string CurrentPassword, string NewPassword);
public sealed record ForgotPasswordRequest(string Email);
public sealed record ResetPasswordRequest(string Email, string Code, string NewPassword);
public sealed record EnrollRequest(string CourseId);
public sealed record UpdateEnrollmentRequest(string? Status, string? CurrentLessonId);
public sealed record AnswerInput(string ExerciseId, string Given);
public sealed record AttemptRequest(string LessonId, AnswerInput[] Answers, int DurationSeconds = 0);
public sealed record SingleAnswerRequest(string Given);
public sealed record CreateCardRequest(string VocabId);
public sealed record GradeCardRequest(int Quality); // SM-2 quality 0..5
public sealed record PlacementStartRequest(string LanguageCode);
public sealed record PlacementAnswerRequest(string ExerciseId, string Given);
public sealed record DuelCreateRequest(string LanguageCode, string Mode = "cpu", int CpuSkill = 50, string? OpponentName = null, int Rounds = 5);
public sealed record DuelAnswerRequest(string Given, string? PlayerId = null);
public sealed record ChampionshipCreateRequest(string LanguageCode, string? Title = null);
public sealed record MistakeCreateRequest(string LanguageCode, string Prompt, string Given, string Correct, string Explanation = "");
public sealed record MistakeUpdateRequest(bool? Resolved, string? Explanation);
public sealed record BookmarkCreateRequest(string Kind, string RefId, string Label = "");
public sealed record NoteCreateRequest(string Title, string Body, string? LanguageCode = null, string[]? Tags = null);
public sealed record NoteUpdateRequest(string? Title, string? Body, string[]? Tags);
public sealed record CultureCompleteRequest(string? QuizAnswer);
public sealed record ScriptProgressRequest(string LanguageCode, string CharacterId, bool Correct);
public sealed record SearchRecordRequest(string Query);
public sealed record ImportRequest(string Kind, ImportItem[] Items);
public sealed record ImportItem(string? Id, string LanguageCode, string Term, string Translation, string? Transliteration = null, string? PartOfSpeech = null, string? CefrLevel = null);
public sealed record AdminLanguageRequest(string Code, string Name, string NativeName, string Script = "Latin", string Direction = "ltr");
public sealed record AdminCourseRequest(string LanguageCode, string Title, string Description = "", string CefrLevel = "A1");
public sealed record AdminLessonRequest(string UnitId, string CourseId, string LanguageCode, string Title, string Kind = "vocab", int XpReward = 10);
public sealed record AdminVocabRequest(string LanguageCode, string Term, string Translation, string Transliteration = "", string PartOfSpeech = "noun", string CefrLevel = "A1");
public sealed record AdminUserUpdateRequest(string? Role, int? Xp, int? Gems);
public sealed record XpAwardRequest(int Amount, string Reason);
public sealed record PagedResult<T>(T[] Items, int Total, int Page, int PageSize);
