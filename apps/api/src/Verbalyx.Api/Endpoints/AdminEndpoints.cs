// Purpose: Admin content import/CRUD, audit log, health and service metadata.
using Verbalyx.Api.Configuration;
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Dtos;
using Verbalyx.Api.Services;
using Verbalyx.Api.Validation;
using Microsoft.Extensions.Options;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class AdminEndpoints
{
    public static void Map(RouteGroupBuilder api)
    {
        // ---- Health and metadata ----
        api.MapGet("/health", (IVerbalyxStore store) => Results.Ok(new { status = "healthy", store = store.ProviderName, demoStore = store.IsDemo, realtimeDuels = "/hubs/duels", timeUtc = DateTimeOffset.UtcNow })).WithTags("System");
        api.MapGet("/health/live", () => Results.Ok(new { status = "live" })).WithTags("System");
        api.MapGet("/health/ready", (IVerbalyxStore store) => Results.Ok(new { status = "ready", languages = store.Languages.Count })).WithTags("System");
        api.MapGet("/version", () => Results.Ok(new { name = "Verbalyx API", version = "1.0.0", publisher = "Czerny Systems", url = VerbalyxConstants.CanonicalUrl, licence = "Proprietary. All Rights Reserved." })).WithTags("System");
        api.MapGet("/meta", (IVerbalyxStore store) => Results.Ok(new
        {
            name = "Verbalyx", version = "1.0.0", publisher = "Czerny Systems", url = VerbalyxConstants.CanonicalUrl,
            authMode = "demo", demoAuthNote = DemoAuthNote, store = store.ProviderName,
            languages = store.Languages.Count, demoSeed = store.IsDemo, demoStore = store.IsDemo, realtimeDuels = "/hubs/duels",
            note = store.IsDemo ? "Seeded demo store with representative content, labelled demo seed. Set ConnectionStrings:VerbalyxPostgres or DATABASE_URL for PostgreSQL. Full catalogue via POST /api/v1/admin/import." : "PostgreSQL store. Demo-seed rows stay labelled IsDemoSeed; full catalogue via POST /api/v1/admin/import.",
        })).WithTags("System");
        api.MapGet("/config/public", (IOptions<ApiOptions> options) => Results.Ok(new
        {
            corsOrigins = options.Value.CorsOrigins, storeProvider = options.Value.StoreProvider,
            rateLimitPermitLimit = options.Value.RateLimitPermitLimit, rateLimitWindowSeconds = options.Value.RateLimitWindowSeconds,
        })).WithTags("System");

        // ---- Admin: import ----
        api.MapPost("/admin/import", (ImportRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var user = CurrentUser(http, store);
                if (req.Items is null || req.Items.Length == 0) return ValidationProblem(["items must not be empty"]);
                if (req.Items.Length > 5000) return ValidationProblem(["items exceeds the 5000 row import limit"]);
                var imported = 0; var skipped = 0;
                foreach (var item in req.Items)
                {
                    if (string.IsNullOrWhiteSpace(item.Term) || string.IsNullOrWhiteSpace(item.Translation)
                        || !store.Languages.Any(l => l.Code == item.LanguageCode)) { skipped++; continue; }
                    var id = item.Id ?? $"{item.LanguageCode}-{Guid.NewGuid().ToString("n")[..8]}";
                    if (store.Vocab.Any(v => v.Id == id)) { skipped++; continue; }
                    store.Vocab.Add(new VocabEntry
                    {
                        Id = id, LanguageCode = item.LanguageCode, Term = item.Term.Trim(), Translation = item.Translation.Trim(),
                        Transliteration = item.Transliteration ?? "", PartOfSpeech = item.PartOfSpeech ?? "noun",
                        CefrLevel = item.CefrLevel ?? "A1", IsDemoSeed = false, Tags = ["imported"],
                    });
                    imported++;
                }
                var job = new ImportJob { Kind = req.Kind ?? "vocab", Received = req.Items.Length, Imported = imported, Skipped = skipped };
                store.Imports.Add(job);
                store.AuditLog(user.Id, "admin.import", "import", job.Id, $"{imported} imported, {skipped} skipped");
                return Results.Created($"/api/v1/admin/imports/{job.Id}", job);
            }
        }).WithTags("Admin");
        api.MapGet("/admin/imports", (HttpContext http, IVerbalyxStore store) =>
            IsAdmin(http, store) ? Results.Ok(store.Imports.OrderByDescending(i => i.CreatedUtc).ToArray()) : Forbidden()).WithTags("Admin");
        api.MapGet("/admin/imports/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            if (!IsAdmin(http, store)) return Forbidden();
            var job = store.Imports.FirstOrDefault(i => i.Id == id);
            return job is null ? NotFound("Import job") : Results.Ok(job);
        }).WithTags("Admin");
        api.MapGet("/admin/stats", (HttpContext http, IVerbalyxStore store) =>
        {
            if (!IsAdmin(http, store)) return Forbidden();
            return Results.Ok(new
            {
                users = store.Users.Count, demoSeedUsers = store.Users.Count(u => u.IsDemoSeed),
                languages = store.Languages.Count, courses = store.Courses.Count, lessons = store.Lessons.Count,
                vocab = store.Vocab.Count, attempts = store.Attempts.Count, duels = store.Duels.Count,
                enrollments = store.Enrollments.Count, auditEntries = store.Audit.Count, store = store.ProviderName,
            });
        }).WithTags("Admin");
        api.MapGet("/admin/users", (HttpContext http, IVerbalyxStore store, ProgressService progress, int? page, int? pageSize) =>
            IsAdmin(http, store) ? Results.Ok(Page(store.Users.Select(u => PublicUser(u, progress)), page, pageSize)) : Forbidden()).WithTags("Admin");
        api.MapPatch("/admin/users/{id}", (string id, AdminUserUpdateRequest req, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var target = store.Users.FirstOrDefault(u => u.Id == id);
                if (target is null) return NotFound("User");
                if (req.Role is "learner" or "admin") target.Role = req.Role;
                else if (req.Role is not null) return ValidationProblem(["role must be learner or admin"]);
                if (req.Xp is not null) target.Xp = Math.Max(0, req.Xp.Value);
                if (req.Gems is not null) target.Gems = Math.Max(0, req.Gems.Value);
                store.AuditLog(CurrentUser(http, store).Id, "admin.user.update", "user", id);
                return Results.Ok(PublicUser(target, progress));
            }
        }).WithTags("Admin");
        api.MapPost("/admin/users/{id}/xp", (string id, XpAwardRequest req, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var target = store.Users.FirstOrDefault(u => u.Id == id);
                if (target is null) return NotFound("User");
                progress.AwardXp(target, req.Amount, $"admin:{req.Reason}");
                store.AuditLog(CurrentUser(http, store).Id, "admin.xp.award", "user", id, req.Amount.ToString());
                return Results.Ok(PublicUser(target, progress));
            }
        }).WithTags("Admin");

        // ---- Admin: content CRUD ----
        api.MapPost("/admin/languages", (AdminLanguageRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.LanguageCode(req.Code).Concat(Validators.Required(req.Name, "name", 80)).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                if (store.Languages.Any(l => l.Code == req.Code)) return Problem(409, "Language already exists");
                var language = new LanguageInfo { Code = req.Code, Name = req.Name, NativeName = req.NativeName, Script = req.Script, Direction = req.Direction, IsDemoSeed = false };
                store.Languages.Add(language);
                store.AuditLog(CurrentUser(http, store).Id, "admin.language.create", "language", req.Code);
                return Results.Created($"/api/v1/languages/{req.Code}", language);
            }
        }).WithTags("Admin");
        api.MapPut("/admin/languages/{code}", (string code, AdminLanguageRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var language = store.Languages.FirstOrDefault(l => l.Code == code);
                if (language is null) return NotFound("Language");
                language.Name = req.Name; language.NativeName = req.NativeName; language.Script = req.Script; language.Direction = req.Direction;
                store.AuditLog(CurrentUser(http, store).Id, "admin.language.update", "language", code);
                return Results.Ok(language);
            }
        }).WithTags("Admin");
        api.MapDelete("/admin/languages/{code}", (string code, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var removed = store.Languages.RemoveAll(l => l.Code == code);
                if (removed > 0) store.AuditLog(CurrentUser(http, store).Id, "admin.language.delete", "language", code);
                return removed == 0 ? NotFound("Language") : Results.NoContent();
            }
        }).WithTags("Admin");
        api.MapPost("/admin/courses", (AdminCourseRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                if (!store.Languages.Any(l => l.Code == req.LanguageCode)) return NotFound("Language");
                var course = new Course { Id = $"{req.LanguageCode}-{Guid.NewGuid().ToString("n")[..8]}", LanguageCode = req.LanguageCode, Title = req.Title, Description = req.Description, CefrLevel = req.CefrLevel, IsDemoSeed = false };
                store.Courses.Add(course);
                store.AuditLog(CurrentUser(http, store).Id, "admin.course.create", "course", course.Id);
                return Results.Created($"/api/v1/courses/{course.Id}", course);
            }
        }).WithTags("Admin");
        api.MapPut("/admin/courses/{id}", (string id, AdminCourseRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var course = store.Courses.FirstOrDefault(c => c.Id == id);
                if (course is null) return NotFound("Course");
                course.Title = req.Title; course.Description = req.Description; course.CefrLevel = req.CefrLevel;
                store.AuditLog(CurrentUser(http, store).Id, "admin.course.update", "course", id);
                return Results.Ok(course);
            }
        }).WithTags("Admin");
        api.MapDelete("/admin/courses/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var removed = store.Courses.RemoveAll(c => c.Id == id);
                return removed == 0 ? NotFound("Course") : Results.NoContent();
            }
        }).WithTags("Admin");
        api.MapPost("/admin/lessons", (AdminLessonRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                if (!store.Courses.Any(c => c.Id == req.CourseId)) return NotFound("Course");
                var lesson = new Lesson { Id = $"{req.LanguageCode}-l{Guid.NewGuid().ToString("n")[..8]}", UnitId = req.UnitId, CourseId = req.CourseId, LanguageCode = req.LanguageCode, Title = req.Title, Kind = req.Kind, XpReward = Math.Clamp(req.XpReward, 0, 200) };
                store.Lessons.Add(lesson);
                store.AuditLog(CurrentUser(http, store).Id, "admin.lesson.create", "lesson", lesson.Id);
                return Results.Created($"/api/v1/lessons/{lesson.Id}", lesson);
            }
        }).WithTags("Admin");
        api.MapPut("/admin/lessons/{id}", (string id, AdminLessonRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var lesson = store.Lessons.FirstOrDefault(l => l.Id == id);
                if (lesson is null) return NotFound("Lesson");
                lesson.Title = req.Title; lesson.Kind = req.Kind; lesson.XpReward = Math.Clamp(req.XpReward, 0, 200);
                store.AuditLog(CurrentUser(http, store).Id, "admin.lesson.update", "lesson", id);
                return Results.Ok(lesson);
            }
        }).WithTags("Admin");
        api.MapDelete("/admin/lessons/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var removed = store.Lessons.RemoveAll(l => l.Id == id);
                return removed == 0 ? NotFound("Lesson") : Results.NoContent();
            }
        }).WithTags("Admin");
        api.MapPost("/admin/vocab", (AdminVocabRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.Required(req.Term, "term", 200).Concat(Validators.Required(req.Translation, "translation", 200)).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                if (!store.Languages.Any(l => l.Code == req.LanguageCode)) return NotFound("Language");
                var vocab = new VocabEntry { Id = $"{req.LanguageCode}-v{Guid.NewGuid().ToString("n")[..8]}", LanguageCode = req.LanguageCode, Term = req.Term, Translation = req.Translation, Transliteration = req.Transliteration, PartOfSpeech = req.PartOfSpeech, CefrLevel = req.CefrLevel, IsDemoSeed = false };
                store.Vocab.Add(vocab);
                store.AuditLog(CurrentUser(http, store).Id, "admin.vocab.create", "vocab", vocab.Id);
                return Results.Created($"/api/v1/vocab/{vocab.Id}", vocab);
            }
        }).WithTags("Admin");
        api.MapPut("/admin/vocab/{id}", (string id, AdminVocabRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var vocab = store.Vocab.FirstOrDefault(v => v.Id == id);
                if (vocab is null) return NotFound("Vocab entry");
                vocab.Term = req.Term; vocab.Translation = req.Translation; vocab.Transliteration = req.Transliteration;
                vocab.PartOfSpeech = req.PartOfSpeech; vocab.CefrLevel = req.CefrLevel;
                store.AuditLog(CurrentUser(http, store).Id, "admin.vocab.update", "vocab", id);
                return Results.Ok(vocab);
            }
        }).WithTags("Admin");
        api.MapDelete("/admin/vocab/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                if (!IsAdmin(http, store)) return Forbidden();
                var removed = store.Vocab.RemoveAll(v => v.Id == id);
                return removed == 0 ? NotFound("Vocab entry") : Results.NoContent();
            }
        }).WithTags("Admin");

        // ---- Audit log ----
        api.MapGet("/audit", (HttpContext http, IVerbalyxStore store, string? action, int? page, int? pageSize) =>
            IsAdmin(http, store)
                ? Results.Ok(Page(store.Audit.Where(a => action is null || a.Action == action).OrderByDescending(a => a.CreatedUtc), page, pageSize))
                : Forbidden()).WithTags("Admin");
        api.MapGet("/audit/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            if (!IsAdmin(http, store)) return Forbidden();
            var entry = store.Audit.FirstOrDefault(a => a.Id == id);
            return entry is null ? NotFound("Audit entry") : Results.Ok(entry);
        }).WithTags("Admin");
        api.MapGet("/audit/user/{userId}", (string userId, HttpContext http, IVerbalyxStore store) =>
            IsAdmin(http, store)
                ? Results.Ok(store.Audit.Where(a => a.ActorId == userId).OrderByDescending(a => a.CreatedUtc).Take(100).ToArray())
                : Forbidden()).WithTags("Admin");
        api.MapGet("/audit/entity/{entity}/{entityId}", (string entity, string entityId, HttpContext http, IVerbalyxStore store) =>
            IsAdmin(http, store)
                ? Results.Ok(store.Audit.Where(a => a.Entity == entity && a.EntityId == entityId).OrderByDescending(a => a.CreatedUtc).ToArray())
                : Forbidden()).WithTags("Admin");
    }
}
