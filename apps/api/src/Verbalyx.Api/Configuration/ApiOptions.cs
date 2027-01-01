// Purpose: Strongly-typed configuration bound from appsettings/environment; secrets stay in env/secret manager.
namespace Verbalyx.Api.Configuration;

// ===== Types / Interfaces =====
public sealed class ApiOptions
{
    public const string SectionName = "Verbalyx";
    public string[] CorsOrigins { get; set; } = ["https://www.czernysystems.com"];
    public int RateLimitPermitLimit { get; set; } = 300;
    public int RateLimitWindowSeconds { get; set; } = 60;
    public string StoreProvider { get; set; } = "SeededDemo";
    public string? PostgresConnectionStringName { get; set; } = "VerbalyxPostgres";
    public bool EnableSwagger { get; set; } = true;
    // Session lifetime for issued bearer sessions (days).
    public int SessionLifetimeDays { get; set; } = 7;
    // Stricter per-IP fixed-window limit for credential endpoints (login/register/reset/...).
    public int AuthRateLimitPermitLimit { get; set; } = 20;
    public int AuthRateLimitWindowSeconds { get; set; } = 60;
    // Password-reset token lifetime (minutes); tokens are hashed at rest and single-use.
    public int PasswordResetTokenMinutes { get; set; } = 30;
    // Demo-only escape hatch: return the reset token in the forgot-password response because no
    // email provider is wired. Defaults to the store being the seeded demo store; never enable
    // this against a real user base. Labelled demoResetToken in the response when it happens.
    public bool ExposeDemoResetToken { get; set; }
}
