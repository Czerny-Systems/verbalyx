# Purpose: Multi-stage build for the Verbalyx API (.NET 8). Proprietary, All Rights Reserved.
# Czerny Systems — https://www.czernysystems.com
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY src/Verbalyx.Api/Verbalyx.Api.csproj src/Verbalyx.Api/
RUN dotnet restore src/Verbalyx.Api/Verbalyx.Api.csproj
COPY src/ src/
RUN dotnet publish src/Verbalyx.Api/Verbalyx.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
USER app
ENTRYPOINT ["dotnet", "Verbalyx.Api.dll"]
