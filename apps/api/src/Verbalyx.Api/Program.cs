// Purpose: Verbalyx API composition root. Proprietary, All Rights Reserved, Czerny Systems.
// Canonical site: https://www.czernysystems.com
// ===== Imports =====
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.OpenApi.Models;
using Verbalyx.Api.Configuration;
using Verbalyx.Api.Data;
using Verbalyx.Api.Endpoints;
using Verbalyx.Api.Middleware;
using Verbalyx.Api.Services;

// ===== Core Logic =====
var builder = WebApplication.CreateBuilder(args);
builder.Services.Configure<ApiOptions>(builder.Configuration.GetSection(ApiOptions.SectionName));
var apiOptions = builder.Configuration.GetSection(ApiOptions.SectionName).Get<ApiOptions>() ?? new ApiOptions();

// PostgreSQL is the canonical production store; the seeded demo store ships until a connection
// string is supplied, behind the same IVerbalyxStore interface.
builder.Services.AddSingleton<IVerbalyxStore, InMemoryVerbalyxStore>();
builder.Services.AddSingleton<SrsService>();
builder.Services.AddSingleton<ScoringService>();
builder.Services.AddSingleton<PlacementService>();
builder.Services.AddSingleton<DuelService>();
builder.Services.AddScoped<ProgressService>();
builder.Services.AddScoped<AnalyticsService>();
builder.Services.AddProblemDetails();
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
    policy.WithOrigins(apiOptions.CorsOrigins).AllowAnyHeader().AllowAnyMethod()));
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
});

var app = builder.Build();
app.UseExceptionHandler();
app.UseMiddleware<SecurityHeadersMiddleware>();
app.UseCors("VerbalyxCors");
app.UseRateLimiter();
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
AdminEndpoints.Map(api);

app.MapGet("/", () => Results.Ok(new
{
    name = "Verbalyx API",
    version = "1.0.0",
    docs = "/swagger",
    health = "/api/v1/health",
    publisher = "Czerny Systems",
    url = "https://www.czernysystems.com",
}));

app.Run();

// Exposed for integration testing.
public partial class Program { }
