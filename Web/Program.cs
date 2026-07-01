using Application;
using Domain.Entities;
using Infrastructure;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Persistense;
using Serilog;
using Web.Filters;

var builder = WebApplication.CreateBuilder(args);

// --- 1. Logging Configuration ---
builder.Host.UseSerilog((context, services, configuration) => configuration
    .ReadFrom.Configuration(context.Configuration)
    .ReadFrom.Services(services)
    .Enrich.FromLogContext()
    .WriteTo.Console());

// --- 2. Services Configuration ---
builder.Services.AddControllers(options =>
    options.Filters.Add<ApiExceptionFilterAttribute>());

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddPersistense(builder.Configuration);
builder.Services.AddHttpContextAccessor();

// --- 3. CORS Configuration  ---
builder.Services.AddCors(options =>
    options.AddPolicy("AllowAll", p => p
        .SetIsOriginAllowed(_ => true)
        .AllowAnyMethod()
        .AllowAnyHeader()
        .AllowCredentials()));

// --- 4. Authentication & Authorization Configuration ---
var skipAuth = builder.Configuration.GetValue<bool>("SkipAuth");

if (skipAuth)
{
    builder.Services.AddAuthentication();
    builder.Services.AddAuthorization(options =>
        options.FallbackPolicy = new Microsoft.AspNetCore.Authorization.AuthorizationPolicyBuilder()
            .RequireAssertion(_ => true)
            .Build());
}
else
{
    builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
        .AddJwtBearer(options =>
        {
            options.Authority = builder.Configuration["Keycloak:Authority"];
            options.Audience = builder.Configuration["Keycloak:ClientId"];
            options.RequireHttpsMetadata = false;
            options.TokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,
            };
        });
    builder.Services.AddAuthorization();
}

var app = builder.Build();

// ponytail: Sqlite training lane has no migrations, just build the schema from the model on boot
if (builder.Configuration.GetValue<bool>("UseSqlite"))
{
    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<PortalDbContext>();
    db.Database.EnsureCreated();

    if (!db.DemoTmps.Any())
    {
        db.DemoTmps.AddRange(
            new DemoTmp { RequestNo = "REQ-0001", TitleTh = "แจ้งซ่อมเครื่องปรับอากาศ", ServiceType = "MAINTENANCE", RequestDate = DateOnly.FromDateTime(DateTime.Today.AddDays(-10)), RequestStatus = "IN_PROGRESS" },
            new DemoTmp { RequestNo = "REQ-0002", TitleTh = "ขอสำเนาเอกสารสัญญาเช่า", ServiceType = "DOCUMENT", RequestDate = DateOnly.FromDateTime(DateTime.Today.AddDays(-7)), RequestStatus = "PENDING" },
            new DemoTmp { RequestNo = "REQ-0003", TitleTh = "สอบถามอัตราค่าเช่าพื้นที่", ServiceType = "INQUIRY", RequestDate = DateOnly.FromDateTime(DateTime.Today.AddDays(-5)), RequestStatus = "COMPLETED", RefNo = 15000m },
            new DemoTmp { RequestNo = "REQ-0004", TitleTh = "ร้องเรียนเสียงดังห้องข้างเคียง", ServiceType = "COMPLAINT", RequestDate = DateOnly.FromDateTime(DateTime.Today.AddDays(-3)), RequestStatus = "CANCELLED", IsActive = false },
            new DemoTmp { RequestNo = "REQ-0005", TitleTh = "แจ้งซ่อมท่อน้ำรั่ว", ServiceType = "MAINTENANCE", RequestDate = DateOnly.FromDateTime(DateTime.Today.AddDays(-1)), RequestStatus = "PENDING" },
            new DemoTmp { RequestNo = "REQ-0006", TitleTh = "ขอใบเสร็จรับเงินค่าเช่า", ServiceType = "DOCUMENT", RequestDate = DateOnly.FromDateTime(DateTime.Today), RequestStatus = "COMPLETED", RefNo = 22000m }
        );
        db.SaveChanges();
    }
}

// --- 5. Middleware Pipeline ---
app.UseRouting();

app.UseCors("AllowAll");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.UseEndpoints(endpoints => endpoints.MapControllers());

// --- 6. SPA (Angular) Configuration ---
app.UseSpa(spa =>
{
    spa.Options.SourcePath = "ClientApp";

    if (app.Environment.IsDevelopment())
    {
        spa.UseProxyToSpaDevelopmentServer("http://localhost:4200");
    }
});

app.MapGet("/health", async (PortalDbContext dbContext, CancellationToken ct) =>
{
    try
    {
        var canConnect = await dbContext.Database.CanConnectAsync(ct);
        return Results.Ok(new { status = canConnect ? "Healthy" : "Unhealthy", database = canConnect });
    }
    catch (Exception ex)
    {
        return Results.Problem(detail: ex.Message, statusCode: StatusCodes.Status503ServiceUnavailable);
    }
});

app.Run();