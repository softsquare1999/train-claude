using Application.Features.Demo.DEMO01;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Web.Models;

namespace Web.Controllers.Demo;

// RESTful demo-request resource: /api/Demo01
// [Authorize(Roles = "DEMO01")]
[AllowAnonymous]
public class Demo01Controller : BaseController
{
    // GET /api/Demo01 — paged list (filters via query string).
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] List.Query model, CancellationToken cancellationToken)
        => Ok(ApiResponse.Ok(await Mediator.Send(model, cancellationToken)));

    // GET /api/Demo01/{uuid} — single record detail.
    [HttpGet("{uuid:guid}")]
    public async Task<IActionResult> Detail(Guid uuid, CancellationToken cancellationToken)
        => Ok(ApiResponse.Ok(await Mediator.Send(new Detail.Query { Uuid = uuid }, cancellationToken)));

    // POST /api/Demo01 — create. Returns the new record's bigint id.
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Save.Command model, CancellationToken cancellationToken)
    {
        model.Uuid = null;
        model.Mode = "add";
        var id = await Mediator.Send(model, cancellationToken);
        return StatusCode(StatusCodes.Status201Created, ApiResponse.Ok(id));
    }

    // PUT /api/Demo01/{uuid} — full update. Returns the record's bigint id.
    [HttpPut("{uuid:guid}")]
    public async Task<IActionResult> Update(Guid uuid, [FromBody] Save.Command model, CancellationToken cancellationToken)
    {
        model.Uuid = uuid;
        model.Mode = "update";
        var id = await Mediator.Send(model, cancellationToken);
        return Ok(ApiResponse.Ok(id));
    }

    // DELETE /api/Demo01/{uuid}
    [HttpDelete("{uuid:guid}")]
    public async Task<IActionResult> Delete(Guid uuid, CancellationToken cancellationToken)
    {
        await Mediator.Send(new Delete.Command { Uuid = uuid }, cancellationToken);
        return Ok(ApiResponse.Ok("ลบข้อมูลแล้ว"));
    }
}
