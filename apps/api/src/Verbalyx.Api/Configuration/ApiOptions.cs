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
}
