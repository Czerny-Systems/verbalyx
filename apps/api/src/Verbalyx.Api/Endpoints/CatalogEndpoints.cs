// Purpose: Catalogue reads: languages, courses, units, lessons, vocab, phrases, grammar,
// dialogues, stories and dictionary search. Seed content is labelled demo seed.
using Verbalyx.Api.Data;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class CatalogEndpoints
{
    public static void Map(RouteGroupBuilder api)
    {
        api.MapGet("/languages", (IVerbalyxStore store, int? page, int? pageSize, string? q) =>
            Results.Ok(Page(store.Languages.Where(l => q is null || l.Name.Contains(q, StringComparison.OrdinalIgnoreCase)), page, pageSize))).WithTags("Catalog");
        api.MapGet("/languages/{code}", (string code, IVerbalyxStore store) =>
        {
            var lang = store.Languages.FirstOrDefault(l => l.Code == code);
            return lang is null ? NotFound("Language") : Results.Ok(lang);
        }).WithTags("Catalog");
        api.MapGet("/languages/{code}/courses", (string code, IVerbalyxStore store) =>
            Results.Ok(store.Courses.Where(c => c.LanguageCode == code).OrderBy(c => c.Order).ToArray())).WithTags("Catalog");
        api.MapGet("/languages/{code}/stats", (string code, IVerbalyxStore store) => Results.Ok(new
        {
            languageCode = code,
            courses = store.Courses.Count(c => c.LanguageCode == code),
            lessons = store.Lessons.Count(l => l.LanguageCode == code),
            vocab = store.Vocab.Count(v => v.LanguageCode == code),
            phrases = store.Phrases.Count(p => p.LanguageCode == code),
            grammarTopics = store.Grammar.Count(g => g.LanguageCode == code),
            dialogues = store.Dialogues.Count(d => d.LanguageCode == code),
            stories = store.Stories.Count(s => s.LanguageCode == code),
            cultureNotes = store.Culture.Count(c => c.LanguageCode == code),
            scriptCharacters = store.ScriptCharacters.Count(c => c.LanguageCode == code),
            demoSeed = true,
            note = "Representative demo seed counts; full catalogue via admin import.",
        })).WithTags("Catalog");
        api.MapGet("/courses", (IVerbalyxStore store, string? language, string? level, int? page, int? pageSize) =>
            Results.Ok(Page(store.Courses.Where(c => (language is null || c.LanguageCode == language) && (level is null || c.CefrLevel == level)), page, pageSize))).WithTags("Catalog");
        api.MapGet("/courses/{id}", (string id, IVerbalyxStore store) =>
        {
            var course = store.Courses.FirstOrDefault(c => c.Id == id);
            return course is null ? NotFound("Course") : Results.Ok(course);
        }).WithTags("Catalog");
        api.MapGet("/courses/{id}/units", (string id, IVerbalyxStore store) =>
            Results.Ok(store.Units.Where(u => u.CourseId == id).OrderBy(u => u.Order).ToArray())).WithTags("Catalog");
        api.MapGet("/courses/{id}/lessons", (string id, IVerbalyxStore store) =>
            Results.Ok(store.Lessons.Where(l => l.CourseId == id).OrderBy(l => l.UnitId).ThenBy(l => l.Order).ToArray())).WithTags("Catalog");
        api.MapGet("/courses/{id}/path", (string id, IVerbalyxStore store) =>
        {
            var course = store.Courses.FirstOrDefault(c => c.Id == id);
            if (course is null) return NotFound("Course");
            return Results.Ok(new
            {
                course,
                units = store.Units.Where(u => u.CourseId == id).OrderBy(u => u.Order).Select(u => new
                {
                    unit = u,
                    lessons = store.Lessons.Where(l => l.UnitId == u.Id).OrderBy(l => l.Order).ToArray(),
                }).ToArray(),
            });
        }).WithTags("Catalog");
        api.MapGet("/units/{id}", (string id, IVerbalyxStore store) =>
        {
            var unit = store.Units.FirstOrDefault(u => u.Id == id);
            return unit is null ? NotFound("Unit") : Results.Ok(unit);
        }).WithTags("Catalog");
        api.MapGet("/units/{id}/lessons", (string id, IVerbalyxStore store) =>
            Results.Ok(store.Lessons.Where(l => l.UnitId == id).OrderBy(l => l.Order).ToArray())).WithTags("Catalog");
        api.MapGet("/lessons", (IVerbalyxStore store, string? language, string? kind, int? page, int? pageSize) =>
            Results.Ok(Page(store.Lessons.Where(l => (language is null || l.LanguageCode == language) && (kind is null || l.Kind == kind)), page, pageSize))).WithTags("Catalog");
        api.MapGet("/lessons/{id}", (string id, IVerbalyxStore store) =>
        {
            var lesson = store.Lessons.FirstOrDefault(l => l.Id == id);
            return lesson is null ? NotFound("Lesson") : Results.Ok(lesson);
        }).WithTags("Catalog");
        api.MapGet("/lessons/{id}/exercises", (string id, IVerbalyxStore store) =>
            Results.Ok(store.Exercises.Where(e => e.LessonId == id).Select(e => PublicExercise(e)).ToArray())).WithTags("Catalog");
        api.MapGet("/lessons/{id}/vocab", (string id, IVerbalyxStore store) =>
        {
            var lesson = store.Lessons.FirstOrDefault(l => l.Id == id);
            if (lesson is null) return NotFound("Lesson");
            return Results.Ok(store.Vocab.Where(v => lesson.VocabIds.Contains(v.Id)).ToArray());
        }).WithTags("Catalog");
        api.MapGet("/exercises/{id}", (string id, IVerbalyxStore store) =>
        {
            var exercise = store.Exercises.FirstOrDefault(e => e.Id == id);
            return exercise is null ? NotFound("Exercise") : Results.Ok(PublicExercise(exercise));
        }).WithTags("Catalog");

        api.MapGet("/vocab", (IVerbalyxStore store, string? language, string? level, string? q, int? page, int? pageSize) =>
            Results.Ok(Page(store.Vocab.Where(v => (language is null || v.LanguageCode == language) && (level is null || v.CefrLevel == level)
                && (q is null || v.Term.Contains(q, StringComparison.OrdinalIgnoreCase) || v.Translation.Contains(q, StringComparison.OrdinalIgnoreCase))), page, pageSize))).WithTags("Dictionary");
        api.MapGet("/vocab/{id}", (string id, IVerbalyxStore store) =>
        {
            var vocab = store.Vocab.FirstOrDefault(v => v.Id == id);
            return vocab is null ? NotFound("Vocab entry") : Results.Ok(vocab);
        }).WithTags("Dictionary");
        api.MapGet("/vocab/{id}/related", (string id, IVerbalyxStore store) =>
        {
            var vocab = store.Vocab.FirstOrDefault(v => v.Id == id);
            if (vocab is null) return NotFound("Vocab entry");
            return Results.Ok(store.Vocab.Where(v => v.LanguageCode == vocab.LanguageCode && v.Id != id).Take(8).ToArray());
        }).WithTags("Dictionary");
        api.MapGet("/phrases", (IVerbalyxStore store, string? language, string? situation, int? page, int? pageSize) =>
            Results.Ok(Page(store.Phrases.Where(p => (language is null || p.LanguageCode == language) && (situation is null || p.Situation == situation)), page, pageSize))).WithTags("Dictionary");
        api.MapGet("/phrases/{id}", (string id, IVerbalyxStore store) =>
        {
            var phrase = store.Phrases.FirstOrDefault(p => p.Id == id);
            return phrase is null ? NotFound("Phrase") : Results.Ok(phrase);
        }).WithTags("Dictionary");
        api.MapGet("/grammar", (IVerbalyxStore store, string? language, string? level, int? page, int? pageSize) =>
            Results.Ok(Page(store.Grammar.Where(g => (language is null || g.LanguageCode == language) && (level is null || g.CefrLevel == level)), page, pageSize))).WithTags("Dictionary");
        api.MapGet("/grammar/{id}", (string id, IVerbalyxStore store) =>
        {
            var topic = store.Grammar.FirstOrDefault(g => g.Id == id);
            return topic is null ? NotFound("Grammar topic") : Results.Ok(topic);
        }).WithTags("Dictionary");
        api.MapGet("/dialogues", (IVerbalyxStore store, string? language, int? page, int? pageSize) =>
            Results.Ok(Page(store.Dialogues.Where(d => language is null || d.LanguageCode == language), page, pageSize))).WithTags("Dictionary");
        api.MapGet("/dialogues/{id}", (string id, IVerbalyxStore store) =>
        {
            var dialogue = store.Dialogues.FirstOrDefault(d => d.Id == id);
            return dialogue is null ? NotFound("Dialogue") : Results.Ok(dialogue);
        }).WithTags("Dictionary");
        api.MapGet("/dialogues/{id}/lines", (string id, IVerbalyxStore store) =>
        {
            var dialogue = store.Dialogues.FirstOrDefault(d => d.Id == id);
            return dialogue is null ? NotFound("Dialogue") : Results.Ok(dialogue.Lines);
        }).WithTags("Dictionary");
        api.MapGet("/stories", (IVerbalyxStore store, string? language, string? level, int? page, int? pageSize) =>
            Results.Ok(Page(store.Stories.Where(s => (language is null || s.LanguageCode == language) && (level is null || s.CefrLevel == level)), page, pageSize))).WithTags("Dictionary");
        api.MapGet("/stories/{id}", (string id, IVerbalyxStore store) =>
        {
            var story = store.Stories.FirstOrDefault(s => s.Id == id);
            return story is null ? NotFound("Story") : Results.Ok(story);
        }).WithTags("Dictionary");
        api.MapGet("/stories/{id}/chapters", (string id, IVerbalyxStore store) =>
        {
            var story = store.Stories.FirstOrDefault(s => s.Id == id);
            return story is null ? NotFound("Story") : Results.Ok(story.Chapters.OrderBy(c => c.Order).ToArray());
        }).WithTags("Dictionary");
        api.MapGet("/dictionary/search", (IVerbalyxStore store, string q, string? language) =>
        {
            if (string.IsNullOrWhiteSpace(q)) return ValidationProblem(["q is required"]);
            var vocab = store.Vocab.Where(v => (language is null || v.LanguageCode == language)
                && (v.Term.Contains(q, StringComparison.OrdinalIgnoreCase) || v.Translation.Contains(q, StringComparison.OrdinalIgnoreCase)
                    || v.Transliteration.Contains(q, StringComparison.OrdinalIgnoreCase))).Take(50).ToArray();
            var phrases = store.Phrases.Where(p => (language is null || p.LanguageCode == language)
                && (p.Text.Contains(q, StringComparison.OrdinalIgnoreCase) || p.Translation.Contains(q, StringComparison.OrdinalIgnoreCase))).Take(20).ToArray();
            return Results.Ok(new { query = q, vocab, phrases, total = vocab.Length + phrases.Length });
        }).WithTags("Dictionary");
        api.MapGet("/dictionary/{language}/{term}", (string language, string term, IVerbalyxStore store) =>
        {
            var entry = store.Vocab.FirstOrDefault(v => v.LanguageCode == language
                && (v.Term.Equals(term, StringComparison.OrdinalIgnoreCase) || v.Translation.Equals(term, StringComparison.OrdinalIgnoreCase)));
            return entry is null ? NotFound("Dictionary entry") : Results.Ok(entry);
        }).WithTags("Dictionary");
        api.MapGet("/dictionary/{language}/word-of-the-day", (string language, IVerbalyxStore store) =>
        {
            var pool = store.Vocab.Where(v => v.LanguageCode == language).ToArray();
            if (pool.Length == 0) return NotFound("Language vocab");
            var index = DateTimeOffset.UtcNow.DayOfYear % pool.Length;
            return Results.Ok(new { date = DateTimeOffset.UtcNow.ToString("yyyy-MM-dd"), entry = pool[index] });
        }).WithTags("Dictionary");
    }
}
