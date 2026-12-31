// Purpose: Representative seeded demo content (labelled demo seed). Full catalogues arrive via admin import endpoint.
using Verbalyx.Api.Domain;
using Verbalyx.Api.Services;
namespace Verbalyx.Api.Data;

// ===== Core Logic =====
public static class SeedData
{
    // English glosses shared across languages, in the same order as each translation row.
    private static readonly string[] Glosses = ["hello", "thank you", "water", "house", "book", "friend", "morning", "love"];
    private static readonly (string Code, string Name, string Native, string Script, string Dir, string Flag, string Family, int Speakers, string Difficulty, string[] Words, string[] Translit)[] Langs =
    [
        ("es", "Spanish", "Español", "Latin", "ltr", "🇪🇸", "Romance", 559, "easy", ["hola", "gracias", "agua", "casa", "libro", "amigo", "mañana", "amor"], ["ola", "grasias", "agwa", "kasa", "leebro", "ameego", "manyana", "amor"]),
        ("fr", "French", "Français", "Latin", "ltr", "🇫🇷", "Romance", 310, "medium", ["bonjour", "merci", "eau", "maison", "livre", "ami", "matin", "amour"], ["bonzhoor", "mairsee", "oh", "mayzon", "leevr", "amee", "matan", "amoor"]),
        ("de", "German", "Deutsch", "Latin", "ltr", "🇩🇪", "Germanic", 134, "medium", ["hallo", "danke", "Wasser", "Haus", "Buch", "Freund", "Morgen", "Liebe"], ["hallo", "danke", "vasser", "hows", "bookh", "froynt", "morgen", "leebe"]),
        ("it", "Italian", "Italiano", "Latin", "ltr", "🇮🇹", "Romance", 68, "easy", ["ciao", "grazie", "acqua", "casa", "libro", "amico", "mattina", "amore"], ["chow", "grahtsee-eh", "ahkwa", "kasa", "leebro", "ameeko", "matteena", "amoreh"]),
        ("pt", "Portuguese", "Português", "Latin", "ltr", "🇵🇹", "Romance", 264, "easy", ["olá", "obrigado", "água", "casa", "livro", "amigo", "manhã", "amor"], ["ola", "obree-gado", "agwa", "kasa", "leevro", "ameego", "manyan", "amor"]),
        ("ja", "Japanese", "日本語", "Kanji/Kana", "ltr", "🇯🇵", "Japonic", 123, "hard", ["こんにちは", "ありがとう", "水", "家", "本", "友達", "朝", "愛"], ["konnichiwa", "arigatou", "mizu", "ie", "hon", "tomodachi", "asa", "ai"]),
        ("ko", "Korean", "한국어", "Hangul", "ltr", "🇰🇷", "Koreanic", 82, "hard", ["안녕하세요", "감사합니다", "물", "집", "책", "친구", "아침", "사랑"], ["annyeonghaseyo", "gamsahamnida", "mul", "jip", "chaek", "chingu", "achim", "sarang"]),
        ("ar", "Arabic", "العربية", "Arabic", "rtl", "🇸🇦", "Semitic", 380, "hard", ["مرحبا", "شكرا", "ماء", "بيت", "كتاب", "صديق", "صباح", "حب"], ["marhaban", "shukran", "ma", "bayt", "kitab", "sadiq", "sabah", "hubb"]),
    ];

    public static void Seed(IVerbalyxStore s)
    {
        // Demo accounts are explicitly labelled demo seed; they are not claimed to be real users.
        var demo = new UserAccount { Id = "demo-learner", Email = "demo@verbalyx.example", DisplayName = "Demo Learner (demo seed)", Role = "learner", IsDemoSeed = true, Xp = 240, StreakDays = 3, LastActiveUtc = DateTimeOffset.UtcNow };
        (demo.Salt, demo.PasswordHash) = PasswordHasher.Hash("demo-password");
        var admin = new UserAccount { Id = "demo-admin", Email = "admin@verbalyx.example", DisplayName = "Demo Admin (demo seed)", Role = "admin", IsDemoSeed = true };
        (admin.Salt, admin.PasswordHash) = PasswordHasher.Hash("admin-password");
        s.Users.AddRange([demo, admin]);
        for (var i = 1; i <= 6; i++)
            s.Users.Add(new UserAccount { Id = $"demo-peer-{i}", Email = $"peer{i}@verbalyx.example", DisplayName = $"Demo Peer {i} (demo seed)", IsDemoSeed = true, Xp = 600 - i * 70, StreakDays = i });

        foreach (var l in Langs)
        {
            s.Languages.Add(new LanguageInfo { Code = l.Code, Name = l.Name, NativeName = l.Native, Script = l.Script, Direction = l.Dir, FlagEmoji = l.Flag, Family = l.Family, SpeakersMillions = l.Speakers, DifficultyForEnglish = l.Difficulty });
            var course = new Course { Id = $"{l.Code}-a1", LanguageCode = l.Code, Title = $"{l.Name} Foundations A1", Description = $"Demo seed course: first steps in {l.Name}. Import the full catalogue via the admin import endpoint.", CefrLevel = "A1", Order = 1 };
            s.Courses.Add(course);
            var vocabIds = new List<string>();
            for (var i = 0; i < Glosses.Length; i++)
            {
                var v = new VocabEntry { Id = $"{l.Code}-v{i + 1}", LanguageCode = l.Code, Term = l.Words[i], Translation = Glosses[i], Transliteration = l.Translit[i], PartOfSpeech = i < 2 ? "phrase" : "noun", Example = $"{l.Words[i]}.", ExampleTranslation = $"{Glosses[i]}.", CefrLevel = "A1", Tags = ["demo-seed", "core"] };
                s.Vocab.Add(v); vocabIds.Add(v.Id);
            }
            string[] unitTitles = ["Greetings and essentials", "Home and people"];
            for (var u = 0; u < 2; u++)
            {
                var unit = new Unit { Id = $"{l.Code}-u{u + 1}", CourseId = course.Id, Title = unitTitles[u], Theme = u == 0 ? "greetings" : "home", Order = u + 1 };
                s.Units.Add(unit);
                for (var les = 0; les < 2; les++)
                {
                    var slice = vocabIds.Skip(u * 4 + les * 2).Take(2).ToArray();
                    var lesson = new Lesson { Id = $"{l.Code}-l{u * 2 + les + 1}", UnitId = unit.Id, CourseId = course.Id, LanguageCode = l.Code, Title = $"{unitTitles[u]} {les + 1}", Kind = les == 0 ? "vocab" : "mixed", Order = les + 1, XpReward = 10 + les * 5, VocabIds = slice };
                    s.Lessons.Add(lesson);
                    foreach (var vid in slice)
                    {
                        var v = s.Vocab.First(x => x.Id == vid);
                        var distractors = Glosses.Where(g => g != v.Translation).Take(3).ToArray();
                        s.Exercises.Add(new Exercise { Id = $"{lesson.Id}-{vid}-mc", LessonId = lesson.Id, Kind = "multiple-choice", Prompt = $"What does \"{v.Term}\" mean?", Choices = [v.Translation, .. distractors], CorrectAnswer = v.Translation, Explanation = $"\"{v.Term}\" means \"{v.Translation}\".", Points = 10 });
                        s.Exercises.Add(new Exercise { Id = $"{lesson.Id}-{vid}-type", LessonId = lesson.Id, Kind = "typing", Prompt = $"Type the {l.Name} word for \"{v.Translation}\".", Choices = [], CorrectAnswer = v.Term, Explanation = $"The word is \"{v.Term}\" ({v.Transliteration}).", Points = 15 });
                    }
                }
            }
            s.Phrases.Add(new Phrase { Id = $"{l.Code}-p1", LanguageCode = l.Code, Text = l.Words[0], Translation = Glosses[0], Situation = "greeting", Register = "neutral" });
            s.Phrases.Add(new Phrase { Id = $"{l.Code}-p2", LanguageCode = l.Code, Text = l.Words[1], Translation = Glosses[1], Situation = "gratitude", Register = "polite" });
            s.Grammar.Add(new GrammarTopic { Id = $"{l.Code}-g1", LanguageCode = l.Code, Title = $"{l.Name} word order basics", Explanation = $"Demo seed overview of basic {l.Name} sentence structure; import full grammar notes via admin import.", Examples = [$"{l.Words[0]} — {Glosses[0]}"], CefrLevel = "A1" });
            s.Dialogues.Add(new Dialogue { Id = $"{l.Code}-d1", LanguageCode = l.Code, Title = "First meeting", Setting = "cafe", Lines = [new DialogueLine { Speaker = "A", Text = l.Words[0], Translation = Glosses[0] }, new DialogueLine { Speaker = "B", Text = l.Words[1], Translation = Glosses[1] }] });
            s.Stories.Add(new Story { Id = $"{l.Code}-s1", LanguageCode = l.Code, Title = "A new friend", CefrLevel = "A1", Chapters = [new StoryChapter { Order = 1, Title = "Morning", Body = $"{l.Words[6]}. {l.Words[0]}, {l.Words[5]}.", Translation = $"Morning. Hello, friend." }] });
            s.Culture.Add(new CultureNote { Id = $"{l.Code}-c1", LanguageCode = l.Code, Title = $"Greeting customs in {l.Name}-speaking places", Body = $"Demo seed culture note about greetings; import the full culture library via admin import.", Category = "customs", QuizQuestion = $"Which word means hello in {l.Name}?", QuizChoices = [l.Words[0], l.Words[2], l.Words[4]], QuizAnswer = l.Words[0] });
            var chars = l.Code switch
            {
                "ja" => new[] { ("あ", "a", "a"), ("い", "i", "i"), ("う", "u", "u"), ("え", "e", "e"), ("お", "o", "o") },
                "ko" => new[] { ("ㄱ", "g/k", "giyeok"), ("ㄴ", "n", "nieun"), ("ㄷ", "d/t", "digeut"), ("ㄹ", "r/l", "rieul"), ("ㅁ", "m", "mieum") },
                "ar" => new[] { ("ا", "a", "alif"), ("ب", "b", "ba"), ("ت", "t", "ta"), ("ث", "th", "tha"), ("ج", "j", "jim") },
                _ => new[] { ("A", "a", "a"), ("B", "b", "b"), ("C", "c", "c"), ("D", "d", "d"), ("E", "e", "e") },
            };
            for (var i = 0; i < chars.Length; i++)
                s.ScriptCharacters.Add(new ScriptCharacter { Id = $"{l.Code}-ch{i + 1}", LanguageCode = l.Code, Character = chars[i].Item1, Sound = chars[i].Item2, Name = chars[i].Item3, ExampleWord = l.Words[0] });
        }

        s.Quests.AddRange([
            new Quest { Id = "daily-lesson", Title = "Complete 1 lesson", Kind = "daily", Target = 1, XpReward = 10, GemReward = 5 },
            new Quest { Id = "daily-xp", Title = "Earn 30 XP", Kind = "daily", Target = 30, XpReward = 15, GemReward = 5 },
            new Quest { Id = "daily-review", Title = "Review 5 cards", Kind = "daily", Target = 5, XpReward = 10, GemReward = 5 },
            new Quest { Id = "weekly-lessons", Title = "Complete 5 lessons this week", Kind = "weekly", Target = 5, XpReward = 50, GemReward = 20 },
            new Quest { Id = "weekly-duel", Title = "Win 2 duels this week", Kind = "weekly", Target = 2, XpReward = 40, GemReward = 15 },
        ]);
        s.Achievements.AddRange([
            new Achievement { Id = "first-lesson", Title = "First Steps", Description = "Complete your first lesson", Metric = "lessons", Threshold = 1, XpReward = 20 },
            new Achievement { Id = "xp-500", Title = "Rising Star", Description = "Earn 500 XP", Metric = "xp", Threshold = 500, XpReward = 50 },
            new Achievement { Id = "streak-7", Title = "Week Warrior", Description = "Reach a 7-day streak", Metric = "streak", Threshold = 7, XpReward = 50 },
            new Achievement { Id = "duel-win", Title = "Duelist", Description = "Win a duel", Metric = "duelWins", Threshold = 1, XpReward = 30 },
            new Achievement { Id = "vocab-50", Title = "Word Collector", Description = "Add 50 review cards", Metric = "cards", Threshold = 50, XpReward = 40 },
        ]);
        s.Enrollments.Add(new Enrollment { Id = "demo-enrollment-es", UserId = "demo-learner", CourseId = "es-a1", LanguageCode = "es", ProgressPercent = 25, CurrentLessonId = "es-l2" });
        s.AuditLog("system", "seed", "store", "demo", "Seeded demo store labelled; 8 languages, representative vocab/lessons.");
    }
}
