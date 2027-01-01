// Purpose: Verbalyx API composition root. Proprietary, All Rights Reserved, Czerny Systems.
// Canonical site: https://www.czernysystems.com
// ===== Imports =====
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.OpenApi.Models;
using Verbalyx.Api.Configuration;
using Verbalyx.Api.Data;
using Verbalyx.Api.Endpoints;
using Verbalyx.Api.Hubs;
using Verbalyx.Api.Middleware;
using Verbalyx.Api.Services;

// ===== Core Logic =====
var builder = WebApplication.CreateBuilder(args);
builder.Services.Configure<ApiOptions>(builder.Configuration.GetSection(ApiOptions.SectionName));
var apiOptions = builder.Configuration.GetSection(ApiOptions.SectionName).Get<ApiOptions>() ?? new ApiOptions();

// PostgreSQL is the canonical production store. It is selected when a connection string is
// supplied via ConnectionStrings:VerbalyxPostgres (env: ConnectionStrings__VerbalyxPostgres)
// or DATABASE_URL (postgres:// URI or keyword string, as managed platforms hand out). With
// neither set, the seeded in-memory demo store runs and /api/v1/health says so honestly.
var configuredConnectionString = builder.Configuration.GetConnectionString(
    string.IsNullOrWhiteSpace(apiOptions.PostgresConnectionStringName) ? "VerbalyxPostgres" : apiOptions.PostgresConnectionStringName);
// An empty appsettings placeholder must not shadow DATABASE_URL.
var postgresConnectionString = string.IsNullOrWhiteSpace(configuredConnectionString)
    ? builder.Configuration["DATABASE_URL"]
    : configuredConnectionString;
if (string.IsNullOrWhiteSpace(postgresConnectionString))
    builder.Services.AddSingleton<IVerbalyxStore, InMemoryVerbalyxStore>();
else
    builder.Services.AddSingleton<IVerbalyxStore>(_ => new PostgresVerbalyxStore(postgresConnectionString));
builder.Services.AddSingleton<SrsService>();
builder.Services.AddSingleton<ScoringService>();
builder.Services.AddSingleton<PlacementService>();
builder.Services.AddSingleton<DuelService>();
builder.Services.AddSingleton<NotificationService>();
builder.Services.AddScoped<ProgressService>();
builder.Services.AddScoped<AnalyticsService>();
// Billing: pricing truth, quotes, subscription state machine, Stripe webhook authority.
builder.Services.AddSingleton<BillingService>();
builder.Services.AddProblemDetails();
builder.Services.AddSignalR();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Verbalyx API",
        Version = "1.0.0",
        Description = "Server-authoritative language-learning API by Czerny Systems. Demo auth and seeded demo content are labelled. Proprietary, All Rights Reserved.",
        Contact = new OpenApiContact { Name = "Czerny Systems", Url = new Uri("https://www.czernysystems.com") },
    });
});
builder.Services.AddCors(options => options.AddPolicy("VerbalyxCors", policy =>
    policy.WithOrigins(apiOptions.CorsOrigins).AllowAnyHeader().AllowAnyMethod().AllowCredentials()));
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(context =>
        RateLimitPartition.GetFixedWindowLimiter(
            context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = apiOptions.RateLimitPermitLimit,
                Window = TimeSpan.FromSeconds(apiOptions.RateLimitWindowSeconds),
                QueueLimit = 0,
            }));
    // Credential endpoints get a much stricter per-IP window on top of the global limiter.
    options.AddPolicy("auth", context =>
        RateLimitPartition.GetFixedWindowLimiter(
            context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = Math.Max(1, apiOptions.AuthRateLimitPermitLimit),
                Window = TimeSpan.FromSeconds(Math.Max(1, apiOptions.AuthRateLimitWindowSeconds)),
                QueueLimit = 0,
            }));
});

var app = builder.Build();
app.UseExceptionHandler();
app.UseMiddleware<SecurityHeadersMiddleware>();
app.UseCors("VerbalyxCors");
app.UseRateLimiter();
// Write-through persistence: after any successful mutating request, flush the store.
// No-op for the in-memory demo store; PostgreSQL upserts changed JSONB snapshots.
app.Use(async (context, next) =>
{
    await next();
    if (context.Response.StatusCode < 400 &&
        context.Request.Method is "POST" or "PUT" or "PATCH" or "DELETE")
        context.RequestServices.GetRequiredService<IVerbalyxStore>().Persist();
});
if (apiOptions.EnableSwagger)
{
    app.UseSwagger();
    app.UseSwaggerUI(options => options.SwaggerEndpoint("/swagger/v1/swagger.json", "Verbalyx API v1"));
}

var api = app.MapGroup("/api/v1");
AuthEndpoints.Map(api);
CatalogEndpoints.Map(api);
LearningEndpoints.Map(api);
GamificationEndpoints.Map(api);
PersonalEndpoints.Map(api);
NotificationEndpoints.Map(api);
AdminEndpoints.Map(api);
BillingEndpoints.Map(api);
app.MapHub<DuelHub>(DuelHub.Route);

app.MapGet("/", () => Results.Ok(new
{
    name = "Verbalyx API",
    version = "1.0.0",
    docs = "/swagger",
    health = "/api/v1/health",
    realtimeDuels = DuelHub.Route,
    publisher = "Czerny Systems",
    url = "https://www.czernysystems.com",
}));

// Resolve the store eagerly: a misconfigured/unreachable PostgreSQL must fail the boot
// loudly, not surface as a 500 on the first request.
_ = app.Services.GetRequiredService<IVerbalyxStore>();

app.Run();

// Exposed for integration testing.
public partial class Program { }
