using Application.Features.Common.Attachments;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Web.Models;

namespace Web.Controllers.Common;

// RESTful attachment resource: /api/Attachment
[AllowAnonymous]
public class AttachmentController : BaseController
{
    // POST /api/Attachment — upload one file (multipart/form-data). Returns the new attachment id.
    // Receives IFormFile here and converts it to bytes so the Application layer stays free of ASP.NET types.
    [HttpPost]
    public async Task<IActionResult> Upload(
        [FromForm] IFormFile file,
        [FromForm] string ownerType,
        [FromForm] long ownerId,
        [FromForm] string? category,
        [FromForm] short? seq,
        CancellationToken cancellationToken)
    {
        using var stream = new MemoryStream();
        await file.CopyToAsync(stream, cancellationToken);

        var command = new Upload.Command
        {
            OwnerType = ownerType,
            OwnerId = ownerId,
            Content = stream.ToArray(),
            OriginalFileName = file.FileName,
            ContentType = file.ContentType,
            FileSize = file.Length,
            Category = category,
            Seq = seq,
        };

        var id = await Mediator.Send(command, cancellationToken);
        return StatusCode(StatusCodes.Status201Created, ApiResponse.Ok(id));
    }

    // GET /api/Attachment?ownerType=&ownerId= — metadata list for one owner record.
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] List.Query model, CancellationToken cancellationToken)
        => Ok(ApiResponse.Ok(await Mediator.Send(model, cancellationToken)));

    // GET /api/Attachment/{id}/content — download the raw file bytes (binary, not wrapped).
    [HttpGet("{id:long}/content")]
    public async Task<IActionResult> Download(long id, CancellationToken cancellationToken)
    {
        var result = await Mediator.Send(new Download.Query { Id = id }, cancellationToken);
        return File(result.Content, result.ContentType, result.FileName);
    }

    // DELETE /api/Attachment/{id} — soft-delete one file.
    [HttpDelete("{id:long}")]
    public async Task<IActionResult> Delete(long id, CancellationToken cancellationToken)
    {
        await Mediator.Send(new Delete.Command { Id = id }, cancellationToken);
        return Ok(ApiResponse.Ok("ลบไฟล์แนบแล้ว"));
    }
}
