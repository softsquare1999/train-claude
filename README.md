# DAD Rental Portal

ระบบเช่า/บริหารสัญญาเช่า — .NET Core API (Clean Architecture) + Angular SPA

## Tech Stack

- **.NET 10** (ASP.NET Core Web API), Clean Architecture: `Domain` / `Application` / `Infrastructure` / `Persistense` / `Web`
- **EF Core 10** + Npgsql — PostgreSQL 16 (production/dev), SQLite (training, ไม่ต้องมี DB server)
- **Angular 21** + PrimeNG + Tailwind (`Web/ClientApp`)
- Auth: Keycloak (JWT)

## โครงสร้างโปรเจค

```
Domain/            Entities, value objects
Application/       Use cases, interfaces, DTOs
Infrastructure/     external services
Persistense/        EF Core DbContext, migrations, repositories
Web/                ASP.NET Core host (controllers, Program.cs)
Web/ClientApp/      Angular SPA
docker/             Dockerfile, compose.yaml (Postgres)
CONTRIBUTING.md     มาตรฐานการเขียนโค้ด (บังคับอ่านก่อน PR)
```

## เริ่มต้นใช้งาน

### Prerequisites

- .NET 10 SDK
- Node 22+
- PostgreSQL 16 (หรือ Docker) — ข้ามได้ถ้าใช้โหมด Training ด้านล่าง

### 1. ตั้งค่า connection string

Connection string ไม่ได้ commit ไว้ใน `appsettings*.json` (เป็นค่าว่างโดยตั้งใจ) ให้ตั้งผ่าน user-secrets หรือ environment variable แทน:

```bash
dotnet user-secrets set "ConnectionStrings:SQL" "Host=localhost;Port=5432;Database=dad_rental;Username=postgres;Password=...;Search Path=rms" --project Web
```

### 2. รันแบบมี PostgreSQL (Development)

```bash
docker compose -f docker/compose.yaml up -d db
dotnet run --project Web
```

### 3. รันแบบ SQLite (Training — ไม่ต้องมี DB server)

```bash
ASPNETCORE_ENVIRONMENT=Training dotnet run --project Web
```

สร้างไฟล์ `training.db` อัตโนมัติตอน start (ผ่าน `EnsureCreated`, ไม่ใช้ EF migrations)

### 4. Frontend

```bash
cd Web/ClientApp
npm install
npm start   # ng serve, http://localhost:4200
```

## Test

```bash
dotnet test                                                       # รันทั้งหมด
dotnet test Application.UnitTests --filter "FullyQualifiedName~SaveTests"  # รันเฉพาะ test class
```

## เอกสารเพิ่มเติม

- มาตรฐานการเขียนโค้ด: [CONTRIBUTING.md](CONTRIBUTING.md)
- Prompt สำหรับงาน frontend: [DesignWeb.md](DesignWeb.md)
- Swagger: `/swagger` (เปิดเฉพาะ Development/Staging)
