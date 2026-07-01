# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Response language

ตอบเป็นภาษาไทยเสมอ ยกเว้น technical term (ชื่อไฟล์, class, method, keyword, error message, คำสั่ง CLI) ให้คงเป็นภาษาอังกฤษตามต้นฉบับ ไม่ต้องแปล

## Commands

### Backend (.NET, `Clean.sln`)

```bash
dotnet build                                          # build whole solution
dotnet test                                           # run all unit tests (xUnit + NSubstitute)
dotnet test --filter "FullyQualifiedName~Demo01"      # run a single test class/method
dotnet run --project Web                              # run API (Development env, needs Postgres — see below)
ASPNETCORE_ENVIRONMENT=Training dotnet run --project Web   # run API against SQLite, no DB server needed
```

Connection string is intentionally blank in `appsettings*.json` — set it via `dotnet user-secrets set "ConnectionStrings:SQL" "..." --project Web` or an env var before running against Postgres.

```bash
docker compose -f docker/compose.yaml up -d db        # local Postgres 16 for Development env
dotnet ef migrations add <Name> --project Persistense --startup-project Web
dotnet ef database update --project Persistense --startup-project Web
```

### Frontend (Angular, `Web/ClientApp`)

```bash
npm install
npm start                       # ng serve, http://localhost:4200
npm run build                   # production build
npm test                        # ng test (Karma/Jasmine)
npm run lint
```

## Architecture

**Clean Architecture, 4 layers + host:** `Domain` → `Application` → `Infrastructure`/`Persistense` → `Web`. `Domain` and `Application` have no dependency on EF Core or ASP.NET.

### Backend request flow

CQRS via MediatR. Each feature lives under `Application/Features/<Area>/<Feature>/` (e.g. `Application/Features/Demo/DEMO01/`) as a flat set of files — `List.cs`, `Detail.cs`, `Save.cs`, `Delete.cs` — each containing both the command/query record and its `IRequestHandler` inline (no separate handler-per-file convention). Commands implement `ICommand`/`ICommand<TResponse>`, queries implement `IQuery<TResponse>` (`Application/Behaviors/ICommand.cs`).

Two MediatR pipeline behaviors wrap every request (`Application/DependencyInjection.cs`):
- `ValidationBehaviour` — runs all FluentValidation validators for the request (auto-registered via `AddValidatorsFromAssembly`), throws `Application.Exceptions.ValidationException` on failure.
- `TransactionBehaviour` — for `ICommand`s only: opens a DB transaction, calls the handler, `SaveChangesAsync`, commits on success / rolls back on exception. Dapper calls made through `ICleanDbContext` inside the same handler enlist in this transaction via `PortalDbContext.Database.CurrentTransaction`.

Controllers (`Web/Controllers/`) are one-per-feature, inherit `BaseController` (lazy `ISender` from `HttpContext.RequestServices`), and just dispatch to MediatR and return `ApiResponse<T>` (`Web/Models/ApiResponse.cs`). `ApiExceptionFilterAttribute` (`Web/Filters/`) is the single place mapping exceptions → HTTP status + `ApiResponse` envelope (`ValidationException`→422, `NotFoundException`→404, else 500) — don't try/catch in controllers or handlers for that purpose.

### Persistence

`PortalDbContext` (`Persistense/PortalDbContext.cs`) does double duty: normal EF Core `DbSet<T>` access, plus raw Dapper query/execute helpers (`ICleanDbContext`) that share the same connection/transaction as EF.

Entities inherit `EntityBase` (`Domain/EntityBase.cs`): client-generated `Uuid` (set in the property initializer, not DB-generated) + audit fields set via `CreateAudit`/`UpdateAudit`, populated by `AuditingInterceptor`. Entity configs inherit `BaseConfiguration<T>` (`Persistense/Configurations/`).

Three DB providers switch on config flags in `Persistense/DependencyInjection.cs`:
- default → Npgsql (Postgres 16)
- `UseInMemoryDb: true` → EF InMemory
- `UseSqlite: true` → SQLite, schema built via `Database.EnsureCreated()` at startup (`Web/Program.cs`) instead of migrations

Postgres-only SQL (`HasSequence`, `nextval()` defaults, `gen_random_uuid()`) is gated behind `Database.IsNpgsql()` in `PortalDbContext.OnModelCreating` — SQLite/InMemory fall back to native autoincrement + the client-generated `Uuid`. When adding a new entity with a DB-generated `long` id, follow this same pattern rather than hardcoding `nextval()` in the entity configuration.

### Frontend

Angular 21 standalone components + PrimeNG + Tailwind, under `Web/ClientApp/src/app/`:
- `core/` — auth guard, HTTP interceptors (auth, header, error → `AlertService`), singleton services
- `shared/` — reusable form controls / layout components, re-exported from `shared/components/index.ts` (import via `@app/shared/components`, not deep paths), plus `TableDefaultsDirective` (`appTable`) and `ButtonActionDirective` (`appAction="add|save|export|cancel|..."`)
- `feature/<area>/<program-code>/` — one folder per screen (`pages/list`, `pages/form`, `services`, `models`), routed by lowercase program-code slug
- `shell/` — header/sidebar layout

Coding conventions (naming, standalone+OnPush, Signals over `BehaviorSubject`, no `any`, HTTP only through services, `takeUntilDestroyed`) are enforced project-wide — see `CONTRIBUTING.md` for the full standard, and `DesignWeb.md` for the prompt template used when generating a new screen (lists the current shared-component inventory).

## Development workflow

งานที่มี function spec หรือ screen mockup ให้ทำตามลำดับนี้เสมอ อย่าข้ามขั้นตอน:

1. **รับ spec** — อ่าน function spec หรือ screen capture ที่ได้รับ ส่วนไหนไม่ชัดเจนให้ถามผู้ใช้ก่อน (grill) อย่าเดาเอง
2. **เขียน spec.md** — เมื่อคำถามครบแล้ว สรุปเป็น `spec.md` (requirement, ขอบเขต, business rule, validation) ใช้เป็นหลักอ้างอิงตลอดงาน
3. **Generate test cases** — จาก spec.md ระบุ test case ที่ต้องผ่านให้ครบก่อนเริ่มเขียนโค้ด
4. **TDD — Red** — เขียนเทสตาม test case ก่อน ยืนยันว่าเทส fail (แดง) เพราะยังไม่มี implementation
5. **Implement** — เขียนโค้ดให้น้อยที่สุดเท่าที่จำเป็นให้เทสผ่าน
6. **TDD — Green** — รันเทสทั้งหมดซ้ำ ต้องผ่านทุกเคสก่อนไปต่อ
7. **/scrutinize** — รีวิวงานด้วย `/scrutinize` ก่อน ship ถ้าผ่านค่อย push ขึ้น `develop`
