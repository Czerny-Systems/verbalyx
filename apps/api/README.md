# Verbalyx API

Server-authoritative language-learning API by **Czerny Systems** — https://www.czernysystems.com

Proprietary. All Rights Reserved. See [LICENSE](LICENSE).

## Stack

- C# ASP.NET Core on .NET 8, layered: `Endpoints / Services / Domain / Data / Dtos / Validation / Middleware / Configuration`
- Solution `Verbalyx.sln`: `Verbalyx.Api` (packable as `CzernySystems.Verbalyx.Api` 1.0.0) + `Verbalyx.Api.Tests` (xUnit)
- Swagger/OpenAPI at `/swagger`, problem details, rate limiting, security headers, config-driven CORS
- Persistence behind `IVerbalyxStore`: seeded demo store ships by default (labelled demo seed, 8 languages with representative vocab/lessons); PostgreSQL is the canonical production store behind the same interface. Full catalogues load via `POST /api/v1/admin/import`.

## Run

```bash
dotnet run --project src/Verbalyx.Api
# API: http://localhost:5000/api/v1/health   Docs: http://localhost:5000/swagger
```

Demo auth is labelled demo: `POST /api/v1/auth/demo` signs in the seeded demo learner; seeded accounts are demo seed and are not real users. Admin routes need the seeded demo admin (`admin@verbalyx.example`) via login, or `X-User-Id: demo-admin` in demo mode.

## Test and pack

```bash
dotnet test Verbalyx.sln
dotnet pack src/Verbalyx.Api -c Release
```

## Docker

```bash
docker build -t verbalyx-api .
docker run -p 8080:8080 verbalyx-api
```

Key server-authoritative rules: lesson scoring, SM-2 review scheduling, placement levelling, XP/leagues/quests, duel and championship outcomes are all computed on the server. Attempts and duels honour `Idempotency-Key`.
