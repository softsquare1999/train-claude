FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base

LABEL org.opencontainers.image.title="DAD Backend"
LABEL org.opencontainers.image.authors="Peer<peer_p@softsquaregroup.com>"
LABEL org.opencontainers.image.source="https://git.softsquaregroup.com/softsquare-int/dad-rental-portal"

ENV DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=false
ENV ASPNETCORE_HTTP_PORTS=80

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
RUN apt-get update && apt-get install -y curl && \
    curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && \
    apt-get install -y nodejs

WORKDIR /src
COPY ["Web/Web.csproj", "Web/"]
COPY ["Application/Application.csproj", "Application/"]
COPY ["Domain/Domain.csproj", "Domain/"]
COPY ["Infrastructure/Infrastructure.csproj", "Infrastructure/"]
COPY ["Persistense/Persistense.csproj", "Persistense/"]
RUN dotnet restore "Web/Web.csproj"

COPY . .
WORKDIR "/src/Web"
RUN dotnet build "Web.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "Web.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final

WORKDIR /app
COPY --from=publish /app/publish .
EXPOSE 80

ENTRYPOINT ["dotnet", "Web.dll"]
