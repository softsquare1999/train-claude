# CONTRIBUTING GUIDE

มาตรฐานการเขียนโค้ดสำหรับโครงการนี้ — ทุกคนในทีมต้องปฏิบัติตามเพื่อให้โค้ดมีความสม่ำเสมอและบำรุงรักษาได้ง่าย

**Tech Stack:** Angular + Tailwind + PrimeNG | .NET Core | PostgreSQL

---

## สารบัญ

1. [Project Structure & Naming Convention](#1-project-structure--naming-convention)
2. [Angular Coding Standard](#2-angular-coding-standard)
3. [Tailwind + PrimeNG Standard](#3-tailwind--primeng-standard)
4. [.NET Core API Standard](#4-net-core-api-standard)
5. [PostgreSQL & Data Access Standard](#5-postgresql--data-access-standard)
6. [Authentication & Security](#6-authentication--security)
7. [Testing Standard](#7-testing-standard)
8. [Git & Code Review](#8-git--code-review)
9. [Environment & Configuration](#9-environment--configuration)
10. [Documentation & DX](#10-documentation--dx)

---

## 1. Project Structure & Naming Convention

### Angular — Folder Structure

```
src/app/
├── core/           # singleton services, guards, interceptors
├── shared/         # shared components, pipes, directives
├── features/       # feature modules (one folder per domain)
│   └── [module]/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── models/
└── layouts/        # shell layouts (sidebar, topbar)
```

> **หมายเหตุ:** `features/demo/` เป็นโมดูล showcase ที่ควร lazy-load เสมอ แต่ในโปรเจคนี้จะถูกรวมเข้าใน route ของ production ด้วย จึงต้องยังปฏิบัติตามมาตรฐานหลักของโปรเจค ยกเว้นเฉพาะส่วนตัวอย่างที่ออกแบบมาเพื่อ demo เท่านั้น

### Angular — Naming

| สิ่งที่ตั้งชื่อ | รูปแบบ | ตัวอย่าง |
|---|---|---|
| File | kebab-case | `user-list.component.ts` |
| Class | PascalCase | `UserListComponent` |
| Interface | PascalCase (ไม่มี `I` prefix — ตาม Angular idiom) | `UserService`, `RentalItem` |
| Enum | PascalCase | `UserRole` |
| Variable / Parameter | camelCase | `userId` |

### .NET Core — Solution Structure

```
Solution/
├── ProjectName.API/            # Controllers, Middleware, Program.cs
├── ProjectName.Application/    # Use Cases, DTOs, Interfaces
├── ProjectName.Domain/         # Entities, Value Objects, Enums
└── ProjectName.Infrastructure/ # EF Core, Repositories, External Services
```

### .NET Core — Naming

| สิ่งที่ตั้งชื่อ | รูปแบบ | ตัวอย่าง |
|---|---|---|
| Class / Method | PascalCase | `GetUserById()` |
| Parameter / Local variable | camelCase | `userId` |
| Private field | `_camelCase` | `_userService` |
| Constant | PascalCase | `MaxRetryCount` |

### Database — Naming

- Table: `snake_case`, singular noun → `user`, `rental_item`, `payment_transaction`
- Column: `snake_case` → `created_at`, `first_name`
- Primary key: `id` (UUID หรือ bigserial)
- Foreign key: `{table}_id` → `user_id`

### Branch Naming

```
feature/PROJ-123-login-page
bugfix/PROJ-456-fix-token-expiry
hotfix/PROJ-789-critical-payment-error
release/v1.2.0
```

---

## 2. Angular Coding Standard

### Component

- ใช้ **standalone component** (Angular 17+) — ไม่ใช้ `NgModule` เว้นแต่จำเป็น
- บังคับใช้ `ChangeDetectionStrategy.OnPush` ทุก component

```typescript
@Component({
  selector: 'app-user-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `...`,
})
export class UserListComponent {}
```

### State Management

- ใช้ **Signal** แทน `BehaviorSubject` เมื่อทำได้

```typescript
// ✅ ถูก
count = signal(0);
doubled = computed(() => this.count() * 2);

// ❌ หลีกเลี่ยง
count$ = new BehaviorSubject(0);
```

### TypeScript

- **strict mode เปิดเสมอ** ใน `tsconfig.json`
- **ห้ามใช้ `any`** — ระบุ type ทุกครั้ง หรือใช้ `unknown` แล้ว narrow

```typescript
// ✅ ถูก
function getUser(id: string): Observable<User> { ... }

// ❌ ผิด
function getUser(id: any): any { ... }
```

### Service & DI

- Inject ผ่าน `inject()` หรือ constructor เท่านั้น — ห้าม `new` โดยตรง
- HTTP call ต้องผ่าน Service เท่านั้น — ห้าม call ใน Component

```typescript
// ✅ ถูก
export class UserListComponent {
  private userService = inject(UserService);
}
```

### Observable / Memory Leak

- Unsubscribe ทุก Observable ด้วย `takeUntilDestroyed()` หรือ `async pipe`

```typescript
// ✅ วิธีที่ 1 — async pipe (แนะนำ)
users$ = this.userService.getAll();
// template: *ngFor="let u of users$ | async"

// ✅ วิธีที่ 2 — takeUntilDestroyed
this.userService.getAll()
  .pipe(takeUntilDestroyed())
  .subscribe(users => this.users.set(users));
```

---

## 3. Tailwind + PrimeNG Standard

### Design Token

- กำหนด **สี, spacing, font** ทั้งหมดใน `tailwind.config.ts` ให้ตรงกับ design system
- ห้าม hardcode hex color ใน template

```typescript
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      primary: { DEFAULT: '#1E40AF', hover: '#1D3FAA' },
      danger:  { DEFAULT: '#DC2626' },
    }
  }
}
```

### PrimeNG

- Theme config กำหนดใน `app.config.ts` — **ห้ามแก้ไฟล์ใน `node_modules`**
- สร้าง shared wrapper component สำหรับ PrimeNG ที่ใช้บ่อย

```
shared/
└── components/
    ├── app-table/       # wrapper ของ p-table
    ├── app-dialog/      # wrapper ของ p-dialog
    └── app-confirm/     # wrapper ของ p-confirmDialog
```

### Style

- **ห้ามใช้ `!important`** เว้นแต่ override PrimeNG ที่หลีกเลี่ยงไม่ได้
- ไม่ mix Tailwind utility กับ SCSS class ที่ทำซ้ำกัน — เลือกอย่างใดอย่างหนึ่ง
- Responsive ทุกหน้าต้องรองรับ `sm` / `md` / `lg` breakpoint

---

## 4. .NET Core API Standard

### Endpoint Design

- RESTful naming:

```
GET    /api/users          # list
GET    /api/users/{id}     # get one
POST   /api/users          # create
PUT    /api/users/{id}     # full update
PATCH  /api/users/{id}     # partial update
DELETE /api/users/{id}     # delete
```

### Response Wrapper

ทุก endpoint ต้องคืน `ApiResponse<T>`:

```csharp
public class ApiResponse<T>
{
    public bool Success { get; set; }
    public T? Data { get; set; }
    public string? Message { get; set; }
    public List<string>? Errors { get; set; }
}
```

### Validation

- ใช้ **FluentValidation** — ห้าม validate ใน Controller โดยตรง

```csharp
public class CreateUserValidator : AbstractValidator<CreateUserRequest>
{
    public CreateUserValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress();
        RuleFor(x => x.Name).NotEmpty().MaximumLength(100);
    }
}
```

### Exception Handling

- จัดการ exception ผ่าน **Global Exception Middleware** — ไม่ try-catch ทั่วทุก endpoint

### Async

- **Async/await ทุก I/O** — ห้ามใช้ `.Result` หรือ `.Wait()`

```csharp
// ✅ ถูก
public async Task<User> GetByIdAsync(Guid id) { ... }

// ❌ ผิด
public User GetById(Guid id) => GetByIdAsync(id).Result;
```

### Logging

- ใช้ `ILogger<T>` เสมอ — ระบุ log level ให้ถูกต้อง

```csharp
_logger.LogInformation("User {UserId} logged in", userId);
_logger.LogWarning("Rate limit exceeded for {IP}", ipAddress);
_logger.LogError(ex, "Failed to process payment {OrderId}", orderId);
```

---

## 5. PostgreSQL & Data Access Standard

### EF Core

- ใช้ **EF Core + Npgsql** — กำหนด `DbContext` เดียว ไม่สร้างหลาย context โดยไม่จำเป็น
- Migration ใช้ EF Migration เสมอ — **ห้าม `ALTER TABLE` โดยตรงบน production**

```bash
dotnet ef migrations add AddUserTable
dotnet ef database update
```

### Base Entity

ทุก table ต้องมี column เหล่านี้:

```csharp
public abstract class BaseEntity
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public bool IsDeleted { get; set; } = false;
}
```

### Security

- **ห้ามใช้ raw SQL string** — ใช้ parameterized query หรือ LINQ เสมอ

```csharp
// ✅ ถูก
var user = await _db.Users
    .Where(u => u.Email == email && !u.IsDeleted)
    .FirstOrDefaultAsync();

// ❌ ผิด (SQL Injection)
var sql = $"SELECT * FROM users WHERE email = '{email}'";
```

- Connection string ต้องอยู่ใน **environment variable** — ห้ามอยู่ใน source code

### Index

- เพิ่ม index บน column ที่ใช้ filter/join บ่อย
- ต้อง review index ก่อน merge ทุกครั้ง

---

## 6. Authentication & Security

- ใช้ **JWT** authentication — กำหนด expiry และ refresh token flow ให้ชัดเจน
- Angular: บังคับ **auth guard** ทุก protected route
- CORS: กำหนด origin ให้ตรง environment — **ห้าม `AllowAnyOrigin` บน production**
- Secret / API key: **ห้ามอยู่ใน source code หรือ git** — ใช้ environment variable หรือ secret manager
- บังคับ **HTTPS** ทุก environment จริง — redirect HTTP → HTTPS

---

## 7. Testing Standard

### .NET Core

- Framework: **xUnit** + **NSubstitute** (หรือ Moq)
- Target coverage: **≥ 70%** สำหรับ Service layer
- Integration test สำหรับ API endpoint หลัก

### Angular

- Framework: **Jest** หรือ Jasmine/Karma
- Test Service และ critical Component logic

### Naming Convention

```
MethodName_Scenario_ExpectedResult

// ตัวอย่าง
GetUser_WhenNotFound_Returns404
CreateOrder_WhenStockEmpty_ThrowsException
```

### Rule

- **ทุก PR ต้องผ่าน test suite ก่อน merge — ห้าม skip**

---

## 8. Git & Code Review

### Commit Message — Conventional Commits

```
<type>(<scope>): <subject>

feat(auth):     add JWT refresh token endpoint
fix(payment):   handle duplicate transaction error
chore(deps):    upgrade Angular to v18
docs(readme):   add local setup instructions
refactor(user): extract UserMapper to separate class
test(order):    add unit test for OrderService
```

### Pull Request

- **1 PR = 1 feature/fix** — ห้ามรวมหลาย concern ใน PR เดียว
- ต้องมี reviewer **อย่างน้อย 1 คน** approve ก่อน merge
- **ห้าม commit โดยตรงที่ `main` หรือ `develop`** — ต้องผ่าน PR ทุกครั้ง
- ใช้ **Squash merge** หรือ rebase ก่อน merge เพื่อให้ history สะอาด

### PR Description Template

```markdown
## สิ่งที่เปลี่ยน
-

## วิธีทดสอบ
-

## Screenshots (ถ้ามี)
```

---

## 9. Environment & Configuration

### Environments

| Environment | วัตถุประสงค์ |
|---|---|
| `development` | local dev |
| `staging` | QA / UAT |
| `production` | production จริง |

### Angular

```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api',
};

// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.example.com/api',
};
```

**ห้าม hardcode URL** ใน component หรือ service

### .NET Core

```
appsettings.json                   # ค่า default + shared
appsettings.Development.json       # ค่า override dev
appsettings.Staging.json           # ค่า override staging
environment variables              # override production (ไม่ commit ไฟล์ production)
```

### Docker

- ต้องมี `docker-compose.yml` สำหรับ local dev
- ทุกคนในทีมต้องใช้ environment เดียวกัน (database version, port)

### .gitignore (ต้องครอบคลุม)

```
.env
appsettings.Production.json
node_modules/
bin/
obj/
dist/
.angular/
*.user
```

---

## 10. Documentation & DX

### README.md (บังคับ)

ต้องมีครบ:

- Tech stack และ version ที่ใช้
- วิธี setup local environment (step-by-step)
- วิธี run project
- Folder structure อธิบายสั้น ๆ
- Link ไปยัง API docs / Wiki

### API Documentation

- ใช้ **Swagger / OpenAPI** — เปิดบน `development` และ `staging` เสมอ
- URL: `https://{host}/swagger`

### Code Comment

- Comment เฉพาะส่วนที่ **logic ซับซ้อน** หรือมี workaround
- **ห้าม comment สิ่งที่ code อ่านออกอยู่แล้ว**

```csharp
// ✅ ถูก — อธิบาย why ไม่ใช่ what
// ใช้ UTC เสมอเพื่อหลีกเลี่ยง timezone issue กับ PostgreSQL timestamptz
var now = DateTime.UtcNow;

// ❌ ผิด — บอกสิ่งที่ชัดอยู่แล้ว
// set now to current datetime
var now = DateTime.Now;
```

---

## Checklist ก่อน Merge PR

```
[ ] โค้ดผ่าน linting และ format แล้ว
[ ] ทุก unit test ผ่าน
[ ] ไม่มี console.log / Debug.WriteLine หลงเหลือ
[ ] ไม่มี hardcode URL / secret ใน code
[ ] Swagger / API contract ไม่เปลี่ยน (หรืออัปเดต docs แล้ว)
[ ] Migration ไม่มี breaking change (หรือแจ้งทีมแล้ว)
[ ] PR description กรอกครบ
[ ] ขนาด PR เหมาะสม — ถ้าใหญ่เกินให้แตก PR
```

---

*อัปเดตล่าสุด: มิถุนายน 2026 — หากมีข้อเสนอแนะเปิด Issue หรือพูดคุยในทีมก่อน PR*
