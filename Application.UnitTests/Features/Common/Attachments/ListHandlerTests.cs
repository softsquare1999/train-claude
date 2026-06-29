using Application.Interfaces;
using Microsoft.Extensions.Logging;
using ListFeature = Application.Features.Common.Attachments.List;

namespace Application.UnitTests.Features.Common.Attachments;

public class ListHandlerTests
{
    [Fact]
    public async Task List_ReturnsMetadataForOwner()
    {
        var context = Substitute.For<ICleanDbContext>();
        var items = new List<ListFeature.AttachmentListItem>
        {
            new() { Id = 1, OriginalFileName = "a.pdf", ContentType = "application/pdf", FileSize = 10 },
            new() { Id = 2, OriginalFileName = "b.png", ContentType = "image/png", FileSize = 20 },
        };
        context
            .QueryAsync<ListFeature.AttachmentListItem>(Arg.Any<string>(), Arg.Any<object>(), Arg.Any<CancellationToken>())
            .Returns(Task.FromResult<IEnumerable<ListFeature.AttachmentListItem>>(items));

        var handler = new ListFeature.Handler(context, Substitute.For<ILogger<ListFeature.Handler>>());
        var result = await handler.Handle(
            new ListFeature.Query { OwnerType = "DEMO_TMP", OwnerId = 123 },
            CancellationToken.None);

        result.Should().HaveCount(2);
        result.Select(x => x.Id).Should().Equal(1, 2);
    }
}
