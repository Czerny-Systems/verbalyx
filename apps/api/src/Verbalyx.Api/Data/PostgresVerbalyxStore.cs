// Purpose: PostgreSQL persistence for Verbalyx (canonical store, Czerny Systems rulebook).
// Strategy: JSONB snapshot-per-collection. Every IVerbalyxStore collection is one row in
// verbalyx_snapshots (collection name -> JSONB payload), loaded into memory at startup and
// written through after every successful mutating request (Program.cs calls Persist()).
// This keeps the exact endpoint/service logic that the seeded demo store runs, while making
// state durable across restarts and deploys. The DDL here mirrors db/migrations/0001_snapshot_store.sql
// and is applied idempotently at startup, so no manual migration step is required to boot;
// run the SQL file directly if your platform requires migrations outside the app.
// Selected when ConnectionStrings:VerbalyxPostgres or DATABASE_URL is set (see Program.cs).
// Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
// ===== Imports =====
using System.Security.Cryptography;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using Npgsql;
using NpgsqlTypes;
using Verbalyx.Api.Domain;
namespace Verbalyx.Api.Data;

// ===== Core Logic =====
public sealed class PostgresVerbalyxStore : IVerbalyxStore, IDisposable
{
    // ===== Constants =====
    private const int StartupConnectAttempts = 15;
    private const int StartupConnectDelaySeconds = 2;
    private const string SchemaDdl = """
        CREATE TABLE IF NOT EXISTS verbalyx_schema_migrations (
            version text PRIMARY KEY,
            applied_utc timestamptz NOT NULL DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS verbalyx_snapshots (
            collection text PRIMARY KEY,
            payload jsonb NOT NULL,
            updated_utc timestamptz NOT NULL DEFAULT now()
        );
        INSERT INTO verbalyx_schema_migrations (version) VALUES ('0001_snapshot_store')
        ON CONFLICT (version) DO NOTHING;
        """;
    private const string UpsertSql = """
        INSERT INTO verbalyx_snapshots (collection, payload, updated_utc)
        VALUES (@collection, @payload, now())
        ON CONFLICT (collection) DO UPDATE SET payload = EXCLUDED.payload, updated_utc = now();
        """;
    // Relaxed escaping keeps non-Latin scripts (Japanese, Korean, Arabic, ...) readable in
    // JSONB instead of \uXXXX sequences. The database must be UTF8-encoded (the postgres
    // Docker image and managed providers default to UTF8; see docs/deployment.md).
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
    };

    // ===== Types / Interfaces =====
    private sealed record Collection(string Name, Func<object> Snapshot, Action<string> Load);

    private readonly string _connectionString;
    private readonly List<Collection> _collections;
    private readonly Dictionary<string, string> _persistedHashes = new();
    private bool _disposed;

    public string ProviderName => "PostgreSQL (JSONB snapshot-per-collection via Npgsql)";
    public bool IsDemo => false;
    public object Gate { get; } = new();
    public List<UserAccount> Users { get; private set; } = []; public List<Session> Sessions { get; private set; } = [];
    public List<PasswordResetToken> PasswordResetTokens { get; private set; } = [];
    public List<LanguageInfo> Languages { get; private set; } = []; public List<Course> Courses { get; private set; } = [];
    public List<Unit> Units { get; private set; } = []; public List<Lesson> Lessons { get; private set; } = [];
    public List<Exercise> Exercises { get; private set; } = []; public List<VocabEntry> Vocab { get; private set; } = [];
    public List<Phrase> Phrases { get; private set; } = []; public List<GrammarTopic> Grammar { get; private set; } = [];
    public List<Dialogue> Dialogues { get; private set; } = []; public List<Story> Stories { get; private set; } = [];
    public List<CultureNote> Culture { get; private set; } = []; public List<ScriptCharacter> ScriptCharacters { get; private set; } = [];
    public List<Enrollment> Enrollments { get; private set; } = []; public List<LessonAttempt> Attempts { get; private set; } = [];
    public List<SrsCard> SrsCards { get; private set; } = []; public List<PlacementSession> Placements { get; private set; } = [];
    public List<Quest> Quests { get; private set; } = []; public List<QuestProgress> QuestProgress { get; private set; } = [];
    public List<Achievement> Achievements { get; private set; } = []; public List<AchievementUnlock> AchievementUnlocks { get; private set; } = [];
    public List<Duel> Duels { get; private set; } = []; public List<Championship> Championships { get; private set; } = [];
    public List<Mistake> Mistakes { get; private set; } = []; public List<Bookmark> Bookmarks { get; private set; } = [];
    public List<Note> Notes { get; private set; } = []; public List<ScriptProgress> ScriptProgress { get; private set; } = [];
    public List<XpEvent> XpEvents { get; private set; } = []; public List<AuditEntry> Audit { get; private set; } = [];
    public List<ImportJob> Imports { get; private set; } = []; public List<SearchHistoryEntry> SearchHistory { get; private set; } = [];
    public List<CultureCompletion> CultureCompletions { get; private set; } = [];
    public Dictionary<string, string> Idempotency { get; private set; } = new();

    public PostgresVerbalyxStore(string connectionString)
    {
        _connectionString = NormalizeConnectionString(connectionString);
        // One registry drives both load and persist, so a collection can never be saved but not
        // loaded (or the reverse). Names are stable storage keys: rename only with a migration.
        _collections =
        [
            Col("users", () => Users, v => Users = v), Col("sessions", () => Sessions, v => Sessions = v),
            Col("passwordResetTokens", () => PasswordResetTokens, v => PasswordResetTokens = v),
            Col("languages", () => Languages, v => Languages = v), Col("courses", () => Courses, v => Courses = v),
            Col("units", () => Units, v => Units = v), Col("lessons", () => Lessons, v => Lessons = v),
            Col("exercises", () => Exercises, v => Exercises = v), Col("vocab", () => Vocab, v => Vocab = v),
            Col("phrases", () => Phrases, v => Phrases = v), Col("grammar", () => Grammar, v => Grammar = v),
            Col("dialogues", () => Dialogues, v => Dialogues = v), Col("stories", () => Stories, v => Stories = v),
            Col("culture", () => Culture, v => Culture = v), Col("scriptCharacters", () => ScriptCharacters, v => ScriptCharacters = v),
            Col("enrollments", () => Enrollments, v => Enrollments = v), Col("attempts", () => Attempts, v => Attempts = v),
            Col("srsCards", () => SrsCards, v => SrsCards = v), Col("placements", () => Placements, v => Placements = v),
            Col("quests", () => Quests, v => Quests = v), Col("questProgress", () => QuestProgress, v => QuestProgress = v),
            Col("achievements", () => Achievements, v => Achievements = v),
            Col("achievementUnlocks", () => AchievementUnlocks, v => AchievementUnlocks = v),
            Col("duels", () => Duels, v => Duels = v), Col("championships", () => Championships, v => Championships = v),
            Col("mistakes", () => Mistakes, v => Mistakes = v), Col("bookmarks", () => Bookmarks, v => Bookmarks = v),
            Col("notes", () => Notes, v => Notes = v), Col("scriptProgress", () => ScriptProgress, v => ScriptProgress = v),
            Col("xpEvents", () => XpEvents, v => XpEvents = v), Col("audit", () => Audit, v => Audit = v),
            Col("imports", () => Imports, v => Imports = v), Col("searchHistory", () => SearchHistory, v => SearchHistory = v),
            Col("cultureCompletions", () => CultureCompletions, v => CultureCompletions = v),
            new("idempotency", () => Idempotency,
                json => Idempotency = JsonSerializer.Deserialize<Dictionary<string, string>>(json, JsonOptions) ?? new()),
        ];
        Initialize();
    }

    private static Collection Col<T>(string name, Func<List<T>> get, Action<List<T>> set) =>
        new(name, () => get(), json => set(JsonSerializer.Deserialize<List<T>>(json, JsonOptions) ?? []));

    // Accepts an Npgsql keyword connection string unchanged, or a postgres:// / postgresql:// URI
    // as handed out by managed platforms via DATABASE_URL. Never logs the result (it holds a secret).
    public static string NormalizeConnectionString(string raw)
    {
        var value = (raw ?? "").Trim();
        if (!value.StartsWith("postgres://", StringComparison.OrdinalIgnoreCase) &&
            !value.StartsWith("postgresql://", StringComparison.OrdinalIgnoreCase))
            return value;
        var uri = new Uri(value);
        var userInfo = uri.UserInfo.Split(':', 2);
        var builder = new NpgsqlConnectionStringBuilder
        {
            Host = uri.Host,
            Port = uri.Port > 0 ? uri.Port : 5432,
            Database = Uri.UnescapeDataString(uri.AbsolutePath.TrimStart('/')),
            Username = Uri.UnescapeDataString(userInfo[0]),
            Password = userInfo.Length > 1 ? Uri.UnescapeDataString(userInfo[1]) : "",
            Pooling = true,
        };
        foreach (var pair in uri.Query.TrimStart('?').Split('&', StringSplitOptions.RemoveEmptyEntries))
        {
            var parts = pair.Split('=', 2);
            if (parts.Length == 2 && parts[0].Equals("sslmode", StringComparison.OrdinalIgnoreCase))
            {
                builder.SslMode = Uri.UnescapeDataString(parts[1]).ToLowerInvariant() switch
                {
                    "disable" => SslMode.Disable,
                    "prefer" => SslMode.Prefer,
                    "require" => SslMode.Require,
                    "verify-ca" => SslMode.VerifyCA,
                    "verify-full" => SslMode.VerifyFull,
                    _ => builder.SslMode,
                };
                // Npgsql 8: sslmode=require encrypts without chain verification; use verify-full
                // in the URI when the provider presents a verifiable certificate chain.
            }
        }
        return builder.ConnectionString;
    }

    private NpgsqlConnection OpenWithRetry()
    {
        Exception? last = null;
        for (var attempt = 1; attempt <= StartupConnectAttempts; attempt++)
        {
            try
            {
                var connection = new NpgsqlConnection(_connectionString);
                connection.Open();
                return connection;
            }
            catch (Exception ex) when (ex is NpgsqlException or TimeoutException)
            {
                last = ex;
                if (attempt < StartupConnectAttempts) Thread.Sleep(TimeSpan.FromSeconds(StartupConnectDelaySeconds));
            }
        }
        // Deliberately no connection-string material in the message: it carries the password.
        throw new InvalidOperationException(
            $"Verbalyx could not connect to PostgreSQL after {StartupConnectAttempts} attempts. " +
            "Check ConnectionStrings:VerbalyxPostgres / DATABASE_URL and that the database is reachable.", last);
    }

    private void Initialize()
    {
        using var connection = OpenWithRetry();
        using (var ddl = new NpgsqlCommand(SchemaDdl, connection)) ddl.ExecuteNonQuery();
        var loaded = new Dictionary<string, string>();
        using (var select = new NpgsqlCommand("SELECT collection, payload::text FROM verbalyx_snapshots", connection))
        using (var reader = select.ExecuteReader())
            while (reader.Read()) loaded[reader.GetString(0)] = reader.GetString(1);
        foreach (var collection in _collections)
            if (loaded.TryGetValue(collection.Name, out var json))
            {
                collection.Load(json);
                _persistedHashes[collection.Name] = Hash(json);
            }
        if (Users.Count == 0)
        {
            // First boot against an empty database: seed the labelled demo catalogue/accounts so the
            // product is usable immediately, then write it through. Real catalogues replace the seed
            // via the admin import endpoint; demo accounts stay labelled IsDemoSeed.
            SeedData.Seed(this);
            AuditLog("system", "store.postgres.seed", "store", "postgres", "Empty PostgreSQL store seeded with labelled demo data.");
            Persist();
        }
        else
        {
            // Drop sessions/reset tokens that expired while the API was down.
            var now = DateTimeOffset.UtcNow;
            Sessions.RemoveAll(s => s.ExpiresUtc <= now);
            PasswordResetTokens.RemoveAll(t => t.ExpiresUtc <= now || t.UsedUtc is not null);
        }
    }

    // Write-through: upserts only collections whose serialized snapshot changed since the last
    // persist, in a single transaction, so a crash mid-write cannot tear collections apart.
    public void Persist()
    {
        lock (Gate)
        {
            var changed = new List<(string Name, string Json, string Hash)>();
            foreach (var collection in _collections)
            {
                var json = JsonSerializer.Serialize(collection.Snapshot(), JsonOptions);
                var hash = Hash(json);
                if (!_persistedHashes.TryGetValue(collection.Name, out var previous) || previous != hash)
                    changed.Add((collection.Name, json, hash));
            }
            if (changed.Count == 0) return;
            using var connection = new NpgsqlConnection(_connectionString);
            connection.Open();
            using var transaction = connection.BeginTransaction();
            foreach (var (name, json, _) in changed)
            {
                using var command = new NpgsqlCommand(UpsertSql, connection, transaction);
                command.Parameters.AddWithValue("collection", name);
                command.Parameters.Add(new NpgsqlParameter("payload", NpgsqlDbType.Jsonb) { Value = json });
                command.ExecuteNonQuery();
            }
            transaction.Commit();
            foreach (var (name, _, hash) in changed) _persistedHashes[name] = hash;
        }
    }

    private static string Hash(string json) =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(json)));

    public void AuditLog(string actorId, string action, string entity, string entityId, string detail = "") =>
        Audit.Add(new AuditEntry { ActorId = actorId, Action = action, Entity = entity, EntityId = entityId, Detail = detail });

    public void Dispose()
    {
        if (_disposed) return;
        _disposed = true;
        try { Persist(); } catch { /* Shutdown flush is best-effort; per-request Persist already ran. */ }
    }
}
