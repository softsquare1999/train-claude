using Application.Exceptions;
using Application.Features.Common.Attachments;
using Application.Interfaces;
using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Persistense;

namespace Application.UnitTests.Features.Common.Attachments;

public class AttachmentHandlerTests
{
    private static PortalDbContext NewContext() =>
        new(new DbContextOptionsBuilder<PortalDbContext>()
            .UseInMemoryDatabase($"attach-{Guid.NewGuid()}")
            .Options);

    private static IFileStorageService EchoStorage()
    {
        var storage = Substitute.For<IFileStorageService>();
        storage.StoreAsync(Arg.Any<byte[]>(), Arg.Any<string>(), Arg.Any<string>(), Arg.Any<CancellationToken>())
            .Returns(ci => Task.FromResult(new StoredFile(
                (byte[])ci[0], ((byte[])ci[0]).LongLength, (string)ci[2], (string)ci[1])));
        storage.RetrieveAsync(Arg.Any<Attachment>(), Arg.Any<CancellationToken>())
            .Returns(ci => Task.FromResult(((Attachment)ci[0]).Content));
        return storage;
    }

    private static Attachment NewAttachment(bool active = true) => new()
    {
        OwnerType = "DEMO_TMP",
        OwnerId = 1,
        OriginalFileName = "report.pdf",
        ContentType = "application/pdf",
        FileSize = 3,
        Content = new byte[] { 1, 2, 3 },
        Active = active,
    };

    [Fact]
    public async Task Upload_WhenValidFile_SavesRowAndReturnsId()
    {
        await using var ctx = NewContext();
        var handler = new Upload.Handler(ctx, EchoStorage(), Substitute.For<ILogger<Upload.Handler>>());
        var bytes = new byte[] { 1, 2, 3, 4 };

        var id = await handler.Handle(new Upload.Command
        {
            OwnerType = "DEMO_TMP",
            OwnerId = 123,
            Content = bytes,
            OriginalFileName = "doc.pdf",
            ContentType = "application/pdf",
            FileSize = bytes.Length,
        }, CancellationToken.None);

        id.Should().BeGreaterThan(0);

        var saved = await ctx.Set<Attachment>().SingleAsync();
        saved.OwnerType.Should().Be("DEMO_TMP");
        saved.OwnerId.Should().Be(123);
        saved.Content.Should().BeEquivalentTo(bytes);
        saved.Active.Should().BeTrue();
    }

    [Fact]
    public async Task Delete_WhenExists_SoftDeletes()
    {
        await using var ctx = NewContext();
        var entity = NewAttachment();
        ctx.Set<Attachment>().Add(entity);
        await ctx.SaveChangesAsync();

        var handler = new Delete.Handler(ctx, Substitute.For<ILogger<Delete.Handler>>());
        await handler.Handle(new Delete.Command { Id = entity.Id }, CancellationToken.None);

        var reloaded = await ctx.Set<Attachment>().SingleAsync(o => o.Id == entity.Id);
        reloaded.Active.Should().BeFalse(); // row kept, flag flipped
    }

    [Fact]
    public async Task Delete_WhenMissing_ThrowsNotFound()
    {
        await using var ctx = NewContext();
        var handler = new Delete.Handler(ctx, Substitute.For<ILogger<Delete.Handler>>());

        var act = () => handler.Handle(new Delete.Command { Id = 999 }, CancellationToken.None);

        await act.Should().ThrowAsync<NotFoundException>();
    }

    [Fact]
    public async Task Download_WhenExists_ReturnsContentAndMetadata()
    {
        await using var ctx = NewContext();
        var entity = NewAttachment();
        ctx.Set<Attachment>().Add(entity);
        await ctx.SaveChangesAsync();

        var handler = new Download.Handler(ctx, EchoStorage(), Substitute.For<ILogger<Download.Handler>>());
        var result = await handler.Handle(new Download.Query { Id = entity.Id }, CancellationToken.None);

        result.FileName.Should().Be("report.pdf");
        result.ContentType.Should().Be("application/pdf");
        result.Content.Should().BeEquivalentTo(new byte[] { 1, 2, 3 });
    }

    [Fact]
    public async Task Download_WhenSoftDeleted_ThrowsNotFound()
    {
        await using var ctx = NewContext();
        var entity = NewAttachment(active: false);
        ctx.Set<Attachment>().Add(entity);
        await ctx.SaveChangesAsync();

        var handler = new Download.Handler(ctx, EchoStorage(), Substitute.For<ILogger<Download.Handler>>());
        var act = () => handler.Handle(new Download.Query { Id = entity.Id }, CancellationToken.None);

        await act.Should().ThrowAsync<NotFoundException>();
    }
}
