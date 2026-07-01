using Application.Exceptions;
using Application.Features.Demo.DEMO01;
using Domain.Entities;
using FluentValidation.TestHelper;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Persistense;

namespace Application.UnitTests.Features.Demo.DEMO01;

public class SaveTests
{
    private static PortalDbContext NewContext() =>
        new(new DbContextOptionsBuilder<PortalDbContext>()
            .UseInMemoryDatabase($"demo01-{Guid.NewGuid()}")
            .Options);

    // Sqlite (unlike the InMemory provider) enforces unique indexes, needed to exercise the
    // real DbUpdateException path when two RequestNo generations collide.
    private static PortalDbContext NewSqliteContext(out SqliteConnection connection)
    {
        connection = new SqliteConnection("DataSource=:memory:");
        connection.Open();
        var ctx = new PortalDbContext(new DbContextOptionsBuilder<PortalDbContext>()
            .UseSqlite(connection)
            .Options);
        ctx.Database.EnsureCreated();
        return ctx;
    }

    private static Save.Command ValidCreateCommand() => new()
    {
        TitleTh = "หัวข้อทดสอบ",
        ServiceType = "REPAIR",
        RequestStatus = "PENDING",
    };

    // --- Save behavior ---

    [Fact]
    public async Task Create_WhenValid_SavesRowAndReturnsGeneratedRequestNo()
    {
        await using var ctx = NewContext();
        var handler = new Save.Handler(ctx, Substitute.For<ILogger<Save.Handler>>());

        var id = await handler.Handle(ValidCreateCommand(), CancellationToken.None);

        id.Should().BeGreaterThan(0);
        var saved = await ctx.Set<DemoTmp>().SingleAsync();
        saved.RequestNo.Should().MatchRegex(@"^SR-\d{4}-\d{3}$");
    }

    [Fact]
    public async Task Create_WhenPriorRecordExistsForYear_IncrementsSequence()
    {
        await using var ctx = NewContext();
        var year = DateTime.UtcNow.Year;
        ctx.Set<DemoTmp>().Add(new DemoTmp { RequestNo = $"SR-{year}-001", TitleTh = "a", ServiceType = "REPAIR", RequestStatus = "PENDING" });
        await ctx.SaveChangesAsync();

        var handler = new Save.Handler(ctx, Substitute.For<ILogger<Save.Handler>>());
        await handler.Handle(ValidCreateCommand(), CancellationToken.None);

        var requestNos = await ctx.Set<DemoTmp>().Select(x => x.RequestNo).ToListAsync();
        requestNos.Should().Contain($"SR-{year}-002");
    }

    [Fact]
    public async Task Update_WhenExists_UpdatesFieldsAndKeepsRequestNo()
    {
        await using var ctx = NewContext();
        var entity = new DemoTmp { RequestNo = "SR-2026-001", TitleTh = "old", ServiceType = "REPAIR", RequestStatus = "PENDING" };
        ctx.Set<DemoTmp>().Add(entity);
        await ctx.SaveChangesAsync();

        var handler = new Save.Handler(ctx, Substitute.For<ILogger<Save.Handler>>());
        var id = await handler.Handle(new Save.Command
        {
            Mode = "update",
            Uuid = entity.Uuid,
            TitleTh = "new title",
            ServiceType = "REPAIR",
            RequestStatus = "APPROVED",
        }, CancellationToken.None);

        id.Should().Be(entity.Id);
        var saved = await ctx.Set<DemoTmp>().SingleAsync();
        saved.TitleTh.Should().Be("new title");
        saved.RequestStatus.Should().Be("APPROVED");
        saved.RequestNo.Should().Be("SR-2026-001");
    }

    [Fact]
    public async Task Update_WhenMissing_ThrowsNotFound()
    {
        await using var ctx = NewContext();
        var handler = new Save.Handler(ctx, Substitute.For<ILogger<Save.Handler>>());

        var act = () => handler.Handle(new Save.Command
        {
            Mode = "update",
            Uuid = Guid.NewGuid(),
            TitleTh = "x",
            ServiceType = "REPAIR",
            RequestStatus = "PENDING",
        }, CancellationToken.None);

        await act.Should().ThrowAsync<NotFoundException>();
    }

    [Fact]
    public async Task Create_WhenRequestNoCollides_ThrowsWithoutRetry()
    {
        await using var ctx = NewSqliteContext(out var connection);
        await using var _ = connection;
        var year = DateTime.UtcNow.Year;
        ctx.Set<DemoTmp>().Add(new DemoTmp { RequestNo = $"SR-{year}-001", TitleTh = "a", ServiceType = "REPAIR", RequestStatus = "PENDING" });
        await ctx.SaveChangesAsync();

        // Simulates the race: a second insert lands on the same RequestNo the unique index already holds.
        ctx.Set<DemoTmp>().Add(new DemoTmp { RequestNo = $"SR-{year}-001", TitleTh = "b", ServiceType = "REPAIR", RequestStatus = "PENDING" });
        var act = () => ctx.SaveChangesAsync();

        await act.Should().ThrowAsync<DbUpdateException>();
    }

    // --- Validation ---

    private static SaveValidator Validator() => new();

    [Fact]
    public void Validate_WhenTitleThEmpty_Fails()
    {
        var cmd = ValidCreateCommand();
        cmd.TitleTh = "";

        Validator().TestValidate(cmd).ShouldHaveValidationErrorFor(x => x.TitleTh);
    }

    [Fact]
    public void Validate_WhenServiceTypeEmpty_Fails()
    {
        var cmd = ValidCreateCommand();
        cmd.ServiceType = "";

        Validator().TestValidate(cmd).ShouldHaveValidationErrorFor(x => x.ServiceType);
    }

    [Fact]
    public void Validate_WhenServiceTypeTooLong_Fails()
    {
        var cmd = ValidCreateCommand();
        cmd.ServiceType = new string('a', 51);

        Validator().TestValidate(cmd).ShouldHaveValidationErrorFor(x => x.ServiceType);
    }

    [Fact]
    public void Validate_WhenRequestStatusInvalid_Fails()
    {
        var cmd = ValidCreateCommand();
        cmd.RequestStatus = "FOO";

        Validator().TestValidate(cmd).ShouldHaveValidationErrorFor(x => x.RequestStatus);
    }

    [Theory]
    [InlineData("PENDING")]
    [InlineData("APPROVED")]
    [InlineData("REJECTED")]
    public void Validate_WhenRequestStatusAllowed_Passes(string status)
    {
        var cmd = ValidCreateCommand();
        cmd.RequestStatus = status;

        Validator().TestValidate(cmd).ShouldNotHaveValidationErrorFor(x => x.RequestStatus);
    }

    [Fact]
    public void Validate_WhenUpdateModeMissingUuid_Fails()
    {
        var cmd = ValidCreateCommand();
        cmd.Mode = "update";
        cmd.Uuid = null;

        Validator().TestValidate(cmd).ShouldHaveValidationErrorFor(x => x.Uuid);
    }

    [Fact]
    public void Validate_WhenValidCreateCommand_Passes()
    {
        Validator().TestValidate(ValidCreateCommand()).ShouldNotHaveAnyValidationErrors();
    }
}
