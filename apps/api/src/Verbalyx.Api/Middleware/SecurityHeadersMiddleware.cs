// Purpose: Security headers and correlation id on every response.
namespace Verbalyx.Api.Middleware;

// ===== Core Logic =====
public sealed class SecurityHeadersMiddleware(RequestDelegate next)
{
    public async Task InvokeAsync(HttpContext context)
    {
        var correlationId = context.Request.Headers["X-Correlation-Id"].FirstOrDefault() ?? Guid.NewGuid().ToString("n");
        context.Response.OnStarting(() =>
        {
            var h = context.Response.Headers;
            h["X-Content-Type-Options"] = "nosniff";
            h["X-Frame-Options"] = "DENY";
            h["Referrer-Policy"] = "no-referrer";
            h["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()";
            h["Content-Security-Policy"] = "default-src 'none'; frame-ancestors 'none'";
            h["X-Correlation-Id"] = correlationId;
            return Task.CompletedTask;
        });
        await next(context);
    }
}
