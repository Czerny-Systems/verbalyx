// Purpose: Enrollments, lesson attempts with server scoring, SM-2 SRS review, placement test.
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Dtos;
using Verbalyx.Api.Services;
using Verbalyx.Api.Validation;
using static Verbalyx.Api.Endpoints.EndpointHelpers;
namespace Verbalyx.Api.Endpoints;

// ===== Core Logic =====
public static class LearningEndpoints
{
    public static void Map(RouteGroupBuilder api)
    {
        // ---- Enrollments ----
        api.MapPost("/enrollments", (EnrollRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var course = store.Courses.FirstOrDefault(c => c.Id == req.CourseId);
                if (course is null) return NotFound("Course");
                var existing = store.Enrollments.FirstOrDefault(e => e.UserId == user.Id && e.CourseId == course.Id && e.Status == "active");
                if (existing is not null) return Results.Ok(existing);
                var enrollment = new Enrollment { UserId = user.Id, CourseId = course.Id, LanguageCode = course.LanguageCode, CurrentLessonId = store.Lessons.FirstOrDefault(l => l.CourseId == course.Id)?.Id };
                store.Enrollments.Add(enrollment);
                store.AuditLog(user.Id, "enrollment.create", "course", course.Id);
                return Results.Created($"/api/v1/enrollments/{enrollment.Id}", enrollment);
            }
        }).WithTags("Learning");
        api.MapGet("/enrollments", (HttpContext http, IVerbalyxStore store, string? status) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.Enrollments.Where(e => e.UserId == user.Id && (status is null || e.Status == status)).ToArray());
        }).WithTags("Learning");
        api.MapGet("/enrollments/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var enrollment = store.Enrollments.FirstOrDefault(e => e.Id == id && e.UserId == user.Id);
            return enrollment is null ? NotFound("Enrollment") : Results.Ok(enrollment);
        }).WithTags("Learning");
        api.MapPatch("/enrollments/{id}", (string id, UpdateEnrollmentRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var enrollment = store.Enrollments.FirstOrDefault(e => e.Id == id && e.UserId == user.Id);
                if (enrollment is null) return NotFound("Enrollment");
                if (req.Status is "active" or "paused" or "completed") enrollment.Status = req.Status;
                else if (req.Status is not null) return ValidationProblem(["status must be active, paused or completed"]);
                if (req.CurrentLessonId is not null) enrollment.CurrentLessonId = req.CurrentLessonId;
                if (enrollment.Status == "completed") enrollment.CompletedUtc = DateTimeOffset.UtcNow;
                return Results.Ok(enrollment);
            }
        }).WithTags("Learning");
        api.MapDelete("/enrollments/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var removed = store.Enrollments.RemoveAll(e => e.Id == id && e.UserId == user.Id);
                return removed == 0 ? NotFound("Enrollment") : Results.NoContent();
            }
        }).WithTags("Learning");
        api.MapGet("/enrollments/{id}/progress", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var enrollment = store.Enrollments.FirstOrDefault(e => e.Id == id && e.UserId == user.Id);
            if (enrollment is null) return NotFound("Enrollment");
            var lessons = store.Lessons.Where(l => l.CourseId == enrollment.CourseId).ToArray();
            var passedIds = store.Attempts.Where(a => a.UserId == user.Id && a.Passed).Select(a => a.LessonId).Distinct().ToArray();
            var passed = lessons.Count(l => passedIds.Contains(l.Id));
            return Results.Ok(new { enrollment.Id, enrollment.CourseId, totalLessons = lessons.Length, passedLessons = passed, progressPercent = lessons.Length == 0 ? 0 : Math.Round(100.0 * passed / lessons.Length, 1) });
        }).WithTags("Learning");

        // ---- Lesson attempts + scoring (idempotent) ----
        api.MapPost("/attempts", (AttemptRequest req, HttpContext http, IVerbalyxStore store, ScoringService scoring, ProgressService progress) =>
            SubmitAttempt(req.LessonId, req, http, store, scoring, progress)).WithTags("Learning");
        api.MapPost("/lessons/{id}/attempts", (string id, AttemptRequest req, HttpContext http, IVerbalyxStore store, ScoringService scoring, ProgressService progress) =>
            SubmitAttempt(id, req, http, store, scoring, progress)).WithTags("Learning");
        api.MapGet("/attempts", (HttpContext http, IVerbalyxStore store, int? page, int? pageSize) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(Page(store.Attempts.Where(a => a.UserId == user.Id).OrderByDescending(a => a.CreatedUtc), page, pageSize));
        }).WithTags("Learning");
        api.MapGet("/attempts/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var attempt = store.Attempts.FirstOrDefault(a => a.Id == id && a.UserId == user.Id);
            return attempt is null ? NotFound("Attempt") : Results.Ok(attempt);
        }).WithTags("Learning");
        api.MapGet("/lessons/{id}/attempts", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.Attempts.Where(a => a.UserId == user.Id && a.LessonId == id).OrderByDescending(a => a.CreatedUtc).ToArray());
        }).WithTags("Learning");
        api.MapPost("/exercises/{id}/answer", (string id, SingleAnswerRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var exercise = store.Exercises.FirstOrDefault(e => e.Id == id);
                if (exercise is null) return NotFound("Exercise");
                var user = CurrentUser(http, store);
                var correct = Validators.AnswersMatch(req.Given ?? "", exercise.CorrectAnswer);
                if (!correct)
                {
                    var lesson = store.Lessons.FirstOrDefault(l => l.Id == exercise.LessonId);
                    store.Mistakes.Add(new Mistake { UserId = user.Id, LanguageCode = lesson?.LanguageCode ?? "", Prompt = exercise.Prompt, Given = req.Given ?? "", Correct = exercise.CorrectAnswer, Explanation = exercise.Explanation });
                }
                return Results.Ok(new { exerciseId = id, correct, correctAnswer = exercise.CorrectAnswer, explanation = exercise.Explanation, points = correct ? exercise.Points : 0 });
            }
        }).WithTags("Learning");

        // ---- SRS review (SM-2, server-scheduled) ----
        api.MapGet("/review/queue", (HttpContext http, IVerbalyxStore store, int? limit) =>
        {
            var user = CurrentUser(http, store);
            var due = store.SrsCards.Where(c => c.UserId == user.Id && c.DueUtc <= DateTimeOffset.UtcNow)
                .OrderBy(c => c.DueUtc).Take(Math.Clamp(limit ?? 20, 1, 100))
                .Select(c => new { card = c, vocab = store.Vocab.FirstOrDefault(v => v.Id == c.VocabId) }).ToArray();
            return Results.Ok(new { dueCount = due.Length, items = due });
        }).WithTags("Review");
        api.MapGet("/review/cards", (HttpContext http, IVerbalyxStore store, int? page, int? pageSize) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(Page(store.SrsCards.Where(c => c.UserId == user.Id).OrderBy(c => c.DueUtc), page, pageSize));
        }).WithTags("Review");
        api.MapPost("/review/cards", (CreateCardRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                if (!store.Vocab.Any(v => v.Id == req.VocabId)) return NotFound("Vocab entry");
                var existing = store.SrsCards.FirstOrDefault(c => c.UserId == user.Id && c.VocabId == req.VocabId);
                if (existing is not null) return Results.Ok(existing);
                var card = new SrsCard { UserId = user.Id, VocabId = req.VocabId };
                store.SrsCards.Add(card);
                return Results.Created($"/api/v1/review/cards/{card.Id}", card);
            }
        }).WithTags("Review");
        api.MapPost("/review/cards/from-lesson/{lessonId}", (string lessonId, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var lesson = store.Lessons.FirstOrDefault(l => l.Id == lessonId);
                if (lesson is null) return NotFound("Lesson");
                var added = 0;
                foreach (var vocabId in lesson.VocabIds)
                {
                    if (!store.SrsCards.Any(c => c.UserId == user.Id && c.VocabId == vocabId))
                    {
                        store.SrsCards.Add(new SrsCard { UserId = user.Id, VocabId = vocabId });
                        added++;
                    }
                }
                return Results.Ok(new { lessonId, added, totalCards = store.SrsCards.Count(c => c.UserId == user.Id) });
            }
        }).WithTags("Review");
        api.MapGet("/review/cards/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var card = store.SrsCards.FirstOrDefault(c => c.Id == id && c.UserId == user.Id);
            return card is null ? NotFound("Review card") : Results.Ok(card);
        }).WithTags("Review");
        api.MapDelete("/review/cards/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var removed = store.SrsCards.RemoveAll(c => c.Id == id && c.UserId == user.Id);
                return removed == 0 ? NotFound("Review card") : Results.NoContent();
            }
        }).WithTags("Review");
        api.MapPost("/review/cards/{id}/grade", (string id, GradeCardRequest req, HttpContext http, IVerbalyxStore store, SrsService srs, ProgressService progress) =>
        {
            var errors = Validators.Quality(req.Quality);
            if (errors.Count > 0) return ValidationProblem(errors);
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var card = store.SrsCards.FirstOrDefault(c => c.Id == id && c.UserId == user.Id);
                if (card is null) return NotFound("Review card");
                srs.Grade(card, req.Quality, DateTimeOffset.UtcNow);
                progress.BumpQuest(user, "daily-review", 1);
                progress.TouchStreak(user);
                return Results.Ok(new { card, maturity = srs.Maturity(card), nextDueUtc = card.DueUtc, algorithm = "SM-2" });
            }
        }).WithTags("Review");
        api.MapGet("/review/stats", (HttpContext http, IVerbalyxStore store, SrsService srs) =>
        {
            var user = CurrentUser(http, store);
            var cards = store.SrsCards.Where(c => c.UserId == user.Id).ToArray();
            return Results.Ok(new
            {
                total = cards.Length,
                dueNow = cards.Count(c => c.DueUtc <= DateTimeOffset.UtcNow),
                dueTomorrow = cards.Count(c => c.DueUtc.Date == DateTimeOffset.UtcNow.Date.AddDays(1)),
                mature = cards.Count(c => srs.Maturity(c) == "mature"),
                young = cards.Count(c => srs.Maturity(c) == "young"),
                fresh = cards.Count(c => srs.Maturity(c) == "new"),
                averageEaseFactor = cards.Length == 0 ? 0 : Math.Round(cards.Average(c => c.EaseFactor), 2),
                totalLapses = cards.Sum(c => c.Lapses),
                algorithm = "SM-2",
            });
        }).WithTags("Review");
        api.MapGet("/review/forecast", (HttpContext http, IVerbalyxStore store, int? days) =>
        {
            var user = CurrentUser(http, store);
            var horizon = Math.Clamp(days ?? 7, 1, 30);
            var forecast = Enumerable.Range(0, horizon).Select(offset =>
            {
                var day = DateTimeOffset.UtcNow.Date.AddDays(offset);
                return new { date = day.ToString("yyyy-MM-dd"), due = store.SrsCards.Count(c => c.UserId == user.Id && c.DueUtc.Date == day) };
            }).ToArray();
            return Results.Ok(forecast);
        }).WithTags("Review");

        // ---- Placement test ----
        api.MapGet("/placement/tests", (IVerbalyxStore store) =>
            Results.Ok(store.Languages.Select(l => new { languageCode = l.Code, language = l.Name, questions = store.Exercises.Count(e => store.Lessons.Any(les => les.Id == e.LessonId && les.LanguageCode == l.Code)), levels = l.CefrLevels }).ToArray())).WithTags("Placement");
        api.MapPost("/placement/start", (PlacementStartRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var lessonIds = store.Lessons.Where(l => l.LanguageCode == req.LanguageCode).Select(l => l.Id).ToHashSet();
                var exercises = store.Exercises.Where(e => lessonIds.Contains(e.LessonId)).Take(10).ToArray();
                if (exercises.Length == 0) return NotFound("Placement test for language");
                var session = new PlacementSession { UserId = user.Id, LanguageCode = req.LanguageCode, ExerciseIds = exercises.Select(e => e.Id).ToArray() };
                store.Placements.Add(session);
                return Results.Created($"/api/v1/placement/sessions/{session.Id}", new
                {
                    session.Id, session.LanguageCode, session.Status,
                    questions = exercises.Select(e => PublicExercise(e)).ToArray(),
                });
            }
        }).WithTags("Placement");
        api.MapGet("/placement/sessions/{id}", (string id, HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            var session = store.Placements.FirstOrDefault(p => p.Id == id && p.UserId == user.Id);
            return session is null ? NotFound("Placement session") : Results.Ok(session);
        }).WithTags("Placement");
        api.MapPost("/placement/sessions/{id}/answer", (string id, PlacementAnswerRequest req, HttpContext http, IVerbalyxStore store) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var session = store.Placements.FirstOrDefault(p => p.Id == id && p.UserId == user.Id);
                if (session is null) return NotFound("Placement session");
                if (session.Status != "in-progress") return Problem(409, "Placement session already completed");
                var exercise = store.Exercises.FirstOrDefault(e => e.Id == req.ExerciseId && session.ExerciseIds.Contains(e.Id));
                if (exercise is null) return NotFound("Exercise in this placement session");
                var correct = Validators.AnswersMatch(req.Given ?? "", exercise.CorrectAnswer);
                session.Answers = [.. session.Answers.Where(a => a.ExerciseId != exercise.Id),
                    new AnswerRecord { ExerciseId = exercise.Id, Given = req.Given ?? "", Correct = correct, Points = correct ? exercise.Points : 0 }];
                return Results.Ok(new { answered = session.Answers.Length, total = session.ExerciseIds.Length });
            }
        }).WithTags("Placement");
        api.MapPost("/placement/sessions/{id}/complete", (string id, HttpContext http, IVerbalyxStore store, PlacementService placement) =>
        {
            lock (store.Gate)
            {
                var user = CurrentUser(http, store);
                var session = store.Placements.FirstOrDefault(p => p.Id == id && p.UserId == user.Id);
                if (session is null) return NotFound("Placement session");
                var max = store.Exercises.Where(e => session.ExerciseIds.Contains(e.Id)).Sum(e => e.Points);
                var earned = session.Answers.Sum(a => a.Points);
                session.ScorePercent = max == 0 ? 0 : (int)Math.Round(100.0 * earned / max);
                session.ResultLevel = placement.LevelFor(session.ScorePercent);
                session.Status = "completed";
                store.AuditLog(user.Id, "placement.complete", "placement", session.Id, session.ResultLevel);
                return Results.Ok(new { session.Id, session.LanguageCode, session.ScorePercent, level = session.ResultLevel, recommendation = placement.Recommendation(session.ResultLevel) });
            }
        }).WithTags("Placement");
        api.MapGet("/placement/sessions/{id}/result", (string id, HttpContext http, IVerbalyxStore store, PlacementService placement) =>
        {
            var user = CurrentUser(http, store);
            var session = store.Placements.FirstOrDefault(p => p.Id == id && p.UserId == user.Id);
            if (session is null) return NotFound("Placement session");
            return Results.Ok(new { session.Id, session.Status, session.ScorePercent, level = session.ResultLevel, recommendation = session.ResultLevel is null ? null : placement.Recommendation(session.ResultLevel) });
        }).WithTags("Placement");
        api.MapGet("/placement/history", (HttpContext http, IVerbalyxStore store) =>
        {
            var user = CurrentUser(http, store);
            return Results.Ok(store.Placements.Where(p => p.UserId == user.Id).OrderByDescending(p => p.CreatedUtc).ToArray());
        }).WithTags("Placement");
    }

    private static IResult SubmitAttempt(string lessonId, AttemptRequest req, HttpContext http, IVerbalyxStore store, ScoringService scoring, ProgressService progress)
    {
        lock (store.Gate)
        {
            var user = CurrentUser(http, store);
            var replayId = IdempotentReplay(http, store, $"attempt:{user.Id}");
            if (replayId is not null)
            {
                var replay = store.Attempts.FirstOrDefault(a => a.Id == replayId);
                if (replay is not null) return Results.Ok(new { attempt = replay, idempotentReplay = true });
            }
            var lesson = store.Lessons.FirstOrDefault(l => l.Id == lessonId);
            if (lesson is null) return NotFound("Lesson");
            if (req.Answers is null || req.Answers.Length == 0) return ValidationProblem(["answers must not be empty"]);
            var inputs = new List<(Exercise, string)>();
            foreach (var answer in req.Answers)
            {
                var exercise = store.Exercises.FirstOrDefault(e => e.Id == answer.ExerciseId && e.LessonId == lesson.Id);
                if (exercise is null) return ValidationProblem([$"exercise {answer.ExerciseId} does not belong to this lesson"]);
                inputs.Add((exercise, answer.Given ?? ""));
            }
            var (answers, scorePercent, _, passed) = scoring.Score(inputs);
            var xp = scoring.LessonXp(lesson, scorePercent, passed);
            var attempt = new LessonAttempt { UserId = user.Id, LessonId = lesson.Id, Answers = answers, ScorePercent = scorePercent, XpEarned = xp, Passed = passed, DurationSeconds = Math.Clamp(req.DurationSeconds, 0, 7200) };
            store.Attempts.Add(attempt);
            RememberIdempotent(http, store, $"attempt:{user.Id}", attempt.Id);
            foreach (var wrong in answers.Where(a => !a.Correct))
            {
                var exercise = store.Exercises.First(e => e.Id == wrong.ExerciseId);
                store.Mistakes.Add(new Mistake { UserId = user.Id, LanguageCode = lesson.LanguageCode, Prompt = exercise.Prompt, Given = wrong.Given, Correct = exercise.CorrectAnswer, Explanation = exercise.Explanation });
            }
            var enrollment = store.Enrollments.FirstOrDefault(e => e.UserId == user.Id && e.CourseId == lesson.CourseId && e.Status == "active");
            if (enrollment is not null && passed)
            {
                var courseLessons = store.Lessons.Where(l => l.CourseId == lesson.CourseId).OrderBy(l => l.UnitId).ThenBy(l => l.Order).ToArray();
                var passedIds = store.Attempts.Where(a => a.UserId == user.Id && a.Passed).Select(a => a.LessonId).Distinct().ToHashSet();
                enrollment.ProgressPercent = courseLessons.Length == 0 ? 0 : Math.Round(100.0 * courseLessons.Count(l => passedIds.Contains(l.Id)) / courseLessons.Length, 1);
                enrollment.CurrentLessonId = courseLessons.FirstOrDefault(l => !passedIds.Contains(l.Id))?.Id;
                if (enrollment.ProgressPercent >= 100) { enrollment.Status = "completed"; enrollment.CompletedUtc = DateTimeOffset.UtcNow; }
            }
            progress.AwardXp(user, xp, $"lesson:{lesson.Id}");
            progress.BumpQuest(user, "daily-lesson", passed ? 1 : 0);
            progress.BumpQuest(user, "weekly-lessons", passed ? 1 : 0);
            progress.BumpQuest(user, "daily-xp", xp);
            store.AuditLog(user.Id, "attempt.submit", "lesson", lesson.Id, $"{scorePercent}%");
            return Results.Created($"/api/v1/attempts/{attempt.Id}", new { attempt, idempotentReplay = false, userXp = user.Xp, streakDays = user.StreakDays });
        }
    }
}
