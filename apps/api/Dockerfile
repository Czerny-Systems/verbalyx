# Purpose: Multi-stage build for the Verbalyx API (.NET 8).
# Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
# Build context is the repository root (see docker-compose.yml):
#   docker build -f apps/api/Dockerfile .
# Runtime configuration is environment-only: DATABASE_URL or
# ConnectionStrings__VerbalyxPostgres selects PostgreSQL; without either, the seeded
# in-memory demo store runs and /api/v1/health reports that honestly.
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY apps/api/src/Verbalyx.Api/Verbalyx.Api.csproj apps/api/src/Verbalyx.Api/
RUN dotnet restore apps/api/src/Verbalyx.Api/Verbalyx.Api.csproj
COPY apps/api/ apps/api/
RUN dotnet publish apps/api/src/Verbalyx.Api/Verbalyx.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
# curl is only for the container HEALTHCHECK against /api/v1/health/live.
RUN apt-get update \
 && apt-get install -y --no-install-recommends curl \
 && rm -rf /var/lib/apt/lists/*
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
USER app
HEALTHCHECK --interval=15s --timeout=3s --start-period=20s --retries=3 \
  CMD curl -fsS http://127.0.0.1:8080/api/v1/health/live || exit 1
ENTRYPOINT ["dotnet", "Verbalyx.Api.dll"]
