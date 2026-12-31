// Purpose: Mistake notebook, bookmarks, notes, culture, script trainer, analytics, global search.
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Dtos;
using Verbalyx.Api.Services;
using Verbalyx.Api.Validation;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class PersonalEndpoints
{
    public static void Map(RouteGroupBuilder api)
    {
        // ---- Mistake notebook ----
        api.MapGet("/mistakes", (HttpContext http, IVerbalyxStore store, bool? resolved, string? language, int? page, int? pageSize) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(Page(store.Mistakes.Where(m => m.UserId == user.Id
                && (resolved is null || m.Resolved == resolved) && (language is null || m.LanguageCode == language))
                .OrderByDescending(m => m.CreatedUtc), page, pageSize));
        }).WithTags("Personal");
        api.MapPost("/mistakes", (MistakeCreateRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.Required(req.Prompt, "prompt").Concat(Validators.Required(req.Correct, "correct")).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var mistake = new Mistake { UserId = user.Id, LanguageCode = req.LanguageCode, Prompt = req.Prompt, Given = req.Given, Correct = req.Correct, Explanation = req.Explanation };
                store.Mistakes.Add(mistake);
                return Results.Created($"/api/v1/mistakes/{mistake.Id}", mistake);
            }
        }).WithTags("Personal");
        api.MapGet("/mistakes/stats", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var mine = store.Mistakes.Where(m => m.UserId == user.Id).ToArray();
            return Results.Ok(new { total = mine.Length, open = mine.Count(m => !m.Resolved), resolved = mine.Count(m => m.Resolved), byLanguage = mine.GroupBy(m => m.LanguageCode).Select(g => new { languageCode = g.Key, count = g.Count() }).ToArray() });
        }).WithTags("Personal");
        api.MapGet("/mistakes/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var mistake = store.Mistakes.FirstOrDefault(m => m.Id == id && m.UserId == user.Id);
            return mistake is null ? NotFound("Mistake") : Results.Ok(mistake);
        }).WithTags("Personal");
        api.MapPatch("/mistakes/{id}", (string id, MistakeUpdateRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var mistake = store.Mistakes.FirstOrDefault(m => m.Id == id && m.UserId == user.Id);
                if (mistake is null) return NotFound("Mistake");
                if (req.Resolved is not null) mistake.Resolved = req.Resolved.Value;
                if (req.Explanation is not null) mistake.Explanation = req.Explanation;
                return Results.Ok(mistake);
            }
        }).WithTags("Personal");
        api.MapDelete("/mistakes/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var removed = store.Mistakes.RemoveAll(m => m.Id == id && m.UserId == user.Id);
                return removed == 0 ? NotFound("Mistake") : Results.NoContent();
            }
        }).WithTags("Personal");
        api.MapPost("/mistakes/{id}/review", (string id, SingleAnswerRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var mistake = store.Mistakes.FirstOrDefault(m => m.Id == id && m.UserId == user.Id);
                if (mistake is null) return NotFound("Mistake");
                mistake.ReviewCount++;
                var correct = Validators.AnswersMatch(req.Given ?? "", mistake.Correct);
                if (correct && mistake.ReviewCount >= 2) mistake.Resolved = true;
                return Results.Ok(new { mistake, correct });
            }
        }).WithTags("Personal");

        // ---- Bookmarks ----
        api.MapGet("/bookmarks", (HttpContext http, IVerbalyxStore store, string? kind) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.Bookmarks.Where(b => b.UserId == user.Id && (kind is null || b.Kind == kind)).OrderByDescending(b => b.CreatedUtc).ToArray());
        }).WithTags("Personal");
        api.MapPost("/bookmarks", (BookmarkCreateRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.Required(req.Kind, "kind", 40).Concat(Validators.Required(req.RefId, "refId", 120)).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var existing = store.Bookmarks.FirstOrDefault(b => b.UserId == user.Id && b.Kind == req.Kind && b.RefId == req.RefId);
                if (existing is not null) return Results.Ok(existing);
                var bookmark = new Bookmark { UserId = user.Id, Kind = req.Kind, RefId = req.RefId, Label = req.Label };
                store.Bookmarks.Add(bookmark);
                return Results.Created($"/api/v1/bookmarks/{bookmark.Id}", bookmark);
            }
        }).WithTags("Personal");
        api.MapGet("/bookmarks/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var bookmark = store.Bookmarks.FirstOrDefault(b => b.Id == id && b.UserId == user.Id);
            return bookmark is null ? NotFound("Bookmark") : Results.Ok(bookmark);
        }).WithTags("Personal");
        api.MapDelete("/bookmarks/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var removed = store.Bookmarks.RemoveAll(b => b.Id == id && b.UserId == user.Id);
                return removed == 0 ? NotFound("Bookmark") : Results.NoContent();
            }
        }).WithTags("Personal");

        // ---- Notes ----
        api.MapGet("/notes", (HttpContext http, IVerbalyxStore store, string? language, string? q, int? page, int? pageSize) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(Page(store.Notes.Where(n => n.UserId == user.Id
                && (language is null || n.LanguageCode == language)
                && (q is null || n.Title.Contains(q, StringComparison.OrdinalIgnoreCase) || n.Body.Contains(q, StringComparison.OrdinalIgnoreCase)))
                .OrderByDescending(n => n.UpdatedUtc), page, pageSize));
        }).WithTags("Personal");
        api.MapPost("/notes", (NoteCreateRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.Required(req.Title, "title", 160).Concat(Validators.Required(req.Body, "body", 10000)).ToList();
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var note = new Note { UserId = user.Id, Title = req.Title.Trim(), Body = req.Body, LanguageCode = req.LanguageCode, Tags = req.Tags ?? [] };
                store.Notes.Add(note);
                return Results.Created($"/api/v1/notes/{note.Id}", note);
            }
        }).WithTags("Personal");
        api.MapGet("/notes/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var note = store.Notes.FirstOrDefault(n => n.Id == id && n.UserId == user.Id);
            return note is null ? NotFound("Note") : Results.Ok(note);
        }).WithTags("Personal");
        api.MapPatch("/notes/{id}", (string id, NoteUpdateRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var note = store.Notes.FirstOrDefault(n => n.Id == id && n.UserId == user.Id);
                if (note is null) return NotFound("Note");
                if (!string.IsNullOrWhiteSpace(req.Title)) note.Title = req.Title.Trim();
                if (req.Body is not null) note.Body = req.Body;
                if (req.Tags is not null) note.Tags = req.Tags;
                note.UpdatedUtc = DateTimeOffset.UtcNow;
                return Results.Ok(note);
            }
        }).WithTags("Personal");
        api.MapDelete("/notes/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var removed = store.Notes.RemoveAll(n => n.Id == id && n.UserId == user.Id);
                return removed == 0 ? NotFound("Note") : Results.NoContent();
            }
        }).WithTags("Personal");

        // ---- Culture ----
        api.MapGet("/culture", (IVerbalyxStore store, string? language, string? category, int? page, int? pageSize) =>
            Results.Ok(Page(store.Culture.Where(c => (language is null || c.LanguageCode == language) && (category is null || c.Category == category)), page, pageSize))).WithTags("Culture");
        api.MapGet("/culture/{id}", (string id, IVerbalyxStore store) =>
        {
            var note = store.Culture.FirstOrDefault(c => c.Id == id);
            return note is null ? NotFound("Culture note") : Results.Ok(note);
        }).WithTags("Culture");
        api.MapGet("/culture/language/{code}", (string code, IVerbalyxStore store) =>
            Results.Ok(store.Culture.Where(c => c.LanguageCode == code).ToArray())).WithTags("Culture");
        api.MapGet("/culture/{id}/quiz", (string id, IVerbalyxStore store) =>
        {
            var note = store.Culture.FirstOrDefault(c => c.Id == id);
            return note is null ? NotFound("Culture note") : Results.Ok(new { note.Id, question = note.QuizQuestion, choices = note.QuizChoices });
        }).WithTags("Culture");
        api.MapPost("/culture/{id}/complete", (string id, CultureCompleteRequest req, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var note = store.Culture.FirstOrDefault(c => c.Id == id);
                if (note is null) return NotFound("Culture note");
                var correct = req.QuizAnswer is not null && Validators.AnswersMatch(req.QuizAnswer, note.QuizAnswer);
                var already = store.CultureCompletions.Any(c => c.UserId == user.Id && c.CultureId == id);
                if (!already)
                {
                    store.CultureCompletions.Add(new CultureCompletion { UserId = user.Id, CultureId = id, QuizCorrect = correct });
                    progress.AwardXp(user, correct ? 10 : 5, $"culture:{id}");
                }
                return Results.Ok(new { cultureId = id, quizCorrect = correct, alreadyCompleted = already, userXp = user.Xp });
            }
        }).WithTags("Culture");
        api.MapGet("/culture/progress/mine", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.CultureCompletions.Where(c => c.UserId == user.Id).ToArray());
        }).WithTags("Culture");

        // ---- Script trainer ----
        api.MapGet("/script/languages", (IVerbalyxStore store) =>
            Results.Ok(store.Languages.Select(l => new { l.Code, l.Name, l.Script, l.Direction, characters = store.ScriptCharacters.Count(c => c.LanguageCode == l.Code) }).ToArray())).WithTags("Script");
        api.MapGet("/script/{code}/characters", (string code, IVerbalyxStore store) =>
            Results.Ok(store.ScriptCharacters.Where(c => c.LanguageCode == code).ToArray())).WithTags("Script");
        api.MapGet("/script/{code}/characters/{id}", (string code, string id, IVerbalyxStore store) =>
        {
            var character = store.ScriptCharacters.FirstOrDefault(c => c.LanguageCode == code && c.Id == id);
            return character is null ? NotFound("Script character") : Results.Ok(character);
        }).WithTags("Script");
        api.MapPost("/script/progress", (ScriptProgressRequest req, HttpContext http, IVerbalyxStore store, ProgressService progress) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                if (!store.ScriptCharacters.Any(c => c.Id == req.CharacterId && c.LanguageCode == req.LanguageCode))
                    return NotFound("Script character");
                var entry = store.ScriptProgress.FirstOrDefault(p => p.UserId == user.Id && p.CharacterId == req.CharacterId);
                if (entry is null)
                {
                    entry = new ScriptProgress { UserId = user.Id, LanguageCode = req.LanguageCode, CharacterId = req.CharacterId };
                    store.ScriptProgress.Add(entry);
                }
                entry.Attempts++;
                if (req.Correct) entry.Correct++;
                entry.UpdatedUtc = DateTimeOffset.UtcNow;
                progress.TouchStreak(user);
                return Results.Ok(new { progress = entry, accuracyPercent = entry.Attempts == 0 ? 0 : (int)Math.Round(100.0 * entry.Correct / entry.Attempts) });
            }
        }).WithTags("Script");
        api.MapGet("/script/progress", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.ScriptProgress.Where(p => p.UserId == user.Id).ToArray());
        }).WithTags("Script");
        api.MapGet("/script/progress/{code}", (string code, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var mine = store.ScriptProgress.Where(p => p.UserId == user.Id && p.LanguageCode == code).ToArray();
            var total = store.ScriptCharacters.Count(c => c.LanguageCode == code);
            return Results.Ok(new { languageCode = code, charactersTotal = total, charactersPractised = mine.Length, attempts = mine.Sum(p => p.Attempts), correct = mine.Sum(p => p.Correct), items = mine });
        }).WithTags("Script");
        api.MapPost("/script/{code}/session", (string code, HttpContext http, IVerbalyxStore store, int? count) =>
        {
            var user = CurrentUser(http, store);
            var characters = store.ScriptCharacters.Where(c => c.LanguageCode == code).ToArray();
            if (characters.Length == 0) return NotFound("Script characters for language");
            var picked = characters.OrderBy(c => store.ScriptProgress.FirstOrDefault(p => p.UserId == user.Id && p.CharacterId == c.Id)?.Attempts ?? 0)
                .Take(Math.Clamp(count ?? 5, 1, 20)).ToArray();
            return Results.Ok(new { languageCode = code, characters = picked });
        }).WithTags("Script");

        // ---- Analytics ----
        api.MapGet("/analytics/overview", (HttpContext http, IVerbalyxStore store, AnalyticsService analytics) =>
            Results.Ok(analytics.Overview(CurrentUser(http, store)))).WithTags("Analytics");
        api.MapGet("/analytics/weekly", (HttpContext http, IVerbalyxStore store, AnalyticsService analytics) =>
            Results.Ok(analytics.DailyActivity(CurrentUser(http, store), 7))).WithTags("Analytics");
        api.MapGet("/analytics/activity", (HttpContext http, IVerbalyxStore store, AnalyticsService analytics, int? days) =>
            Results.Ok(analytics.DailyActivity(CurrentUser(http, store), Math.Clamp(days ?? 30, 1, 90)))).WithTags("Analytics");
        api.MapGet("/analytics/accuracy", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var answers = store.Attempts.Where(a => a.UserId == user.Id).SelectMany(a => a.Answers).ToArray();
            return Results.Ok(new { answers = answers.Length, correct = answers.Count(a => a.Correct), accuracyPercent = answers.Length == 0 ? 0 : (int)Math.Round(100.0 * answers.Count(a => a.Correct) / answers.Length) });
        }).WithTags("Analytics");
        api.MapGet("/analytics/vocab-growth", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var cards = store.SrsCards.Where(c => c.UserId == user.Id).ToArray();
            return Results.Ok(new { totalCards = cards.Length, mature = cards.Count(c => c.IntervalDays >= 21), learning = cards.Count(c => c.IntervalDays < 21), bookmarkedVocab = store.Bookmarks.Count(b => b.UserId == user.Id && b.Kind == "vocab") });
        }).WithTags("Analytics");
        api.MapGet("/analytics/time", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var attempts = store.Attempts.Where(a => a.UserId == user.Id).ToArray();
            return Results.Ok(new { totalSeconds = attempts.Sum(a => a.DurationSeconds), sessions = attempts.Length, averageSeconds = attempts.Length == 0 ? 0 : (int)Math.Round(attempts.Average(a => a.DurationSeconds)) });
        }).WithTags("Analytics");
        api.MapGet("/analytics/heatmap", (HttpContext http, IVerbalyxStore store, AnalyticsService analytics) =>
            Results.Ok(analytics.DailyActivity(CurrentUser(http, store), 90))).WithTags("Analytics");
        api.MapGet("/analytics/languages", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.Enrollments.Where(e => e.UserId == user.Id)
                .Select(e => new { e.LanguageCode, e.CourseId, e.Status, e.ProgressPercent }).ToArray());
        }).WithTags("Analytics");
        api.MapGet("/analytics/forecast", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var dueNext7 = store.SrsCards.Count(c => c.UserId == user.Id && c.DueUtc <= DateTimeOffset.UtcNow.AddDays(7));
            return Results.Ok(new { reviewsDueNext7Days = dueNext7, streakDays = user.StreakDays, xp = user.Xp, note = "Forecast from server SRS schedule (SM-2)." });
        }).WithTags("Analytics");

        // ---- Global search ----
        api.MapGet("/search", (string q, IVerbalyxStore store, string? language) =>
        {
            if (string.IsNullOrWhiteSpace(q)) return ValidationProblem(["q is required"]);
            bool Match(string value) => value.Contains(q, StringComparison.OrdinalIgnoreCase);
            return Results.Ok(new
            {
                query = q,
                languages = store.Languages.Where(l => Match(l.Name) || Match(l.NativeName)).Take(10).ToArray(),
                courses = store.Courses.Where(c => (language is null || c.LanguageCode == language) && Match(c.Title)).Take(10).ToArray(),
                lessons = store.Lessons.Where(l => (language is null || l.LanguageCode == language) && Match(l.Title)).Take(10).ToArray(),
                vocab = store.Vocab.Where(v => (language is null || v.LanguageCode == language) && (Match(v.Term) || Match(v.Translation))).Take(20).ToArray(),
                phrases = store.Phrases.Where(p => (language is null || p.LanguageCode == language) && (Match(p.Text) || Match(p.Translation))).Take(10).ToArray(),
                grammar = store.Grammar.Where(g => (language is null || g.LanguageCode == language) && Match(g.Title)).Take(10).ToArray(),
                stories = store.Stories.Where(s => (language is null || s.LanguageCode == language) && Match(s.Title)).Take(10).ToArray(),
                culture = store.Culture.Where(c => (language is null || c.LanguageCode == language) && Match(c.Title)).Take(10).ToArray(),
            });
        }).WithTags("Search");
        api.MapGet("/search/suggest", (string q, IVerbalyxStore store) =>
        {
            if (string.IsNullOrWhiteSpace(q)) return Results.Ok(Array.Empty<string>());
            var suggestions = store.Vocab.Where(v => v.Term.StartsWith(q, StringComparison.OrdinalIgnoreCase) || v.Translation.StartsWith(q, StringComparison.OrdinalIgnoreCase))
                .Select(v => v.Translation).Concat(store.Languages.Where(l => l.Name.StartsWith(q, StringComparison.OrdinalIgnoreCase)).Select(l => l.Name))
                .Distinct().Take(10).ToArray();
            return Results.Ok(suggestions);
        }).WithTags("Search");
        api.MapGet("/search/recent", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.SearchHistory.Where(s => s.UserId == user.Id).OrderByDescending(s => s.CreatedUtc).Take(20).ToArray());
        }).WithTags("Search");
        api.MapPost("/search/recent", (SearchRecordRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            var errors = Validators.Required(req.Query, "query", 200);
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var entry = new SearchHistoryEntry { UserId = user.Id, Query = req.Query.Trim() };
                store.SearchHistory.Add(entry);
                return Results.Created("/api/v1/search/recent", entry);
            }
        }).WithTags("Search");
        api.MapDelete("/search/recent", (HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var removed = store.SearchHistory.RemoveAll(s => s.UserId == user.Id);
                return Results.Ok(new { cleared = removed });
            }
        }).WithTags("Search");
    }
}
