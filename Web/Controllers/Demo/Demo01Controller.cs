using Application.Features.Demo.DEMO01;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Web.Models;

namespace Web.Controllers.Demo;

// [Authorize(Roles = "DEMO01")]
[AllowAnonymous]
public class Demo01Controller : BaseController
{
    // LIST
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] List.Query model, CancellationToken cancellationToken)
        => Ok(ApiResponse.Ok(await Mediator.Send(model, cancellationToken)));

    // DETAIL
    [HttpGet("{uuid:guid}")]
    public async Task<IActionResult> Detail(Guid uuid, CancellationToken cancellationToken)
        => Ok(ApiResponse.Ok(await Mediator.Send(new Detail.Query { Uuid = uuid }, cancellationToken)));

    // INSERT
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Save.Command model, CancellationToken cancellationToken)
    {
        model.Uuid = null;
        model.Mode = "add";
        var id = await Mediator.Send(model, cancellationToken);
        return StatusCode(StatusCodes.Status201Created, ApiResponse.Ok(id));
    }

    // UPDATE
    [HttpPut("{uuid:guid}")]
    public async Task<IActionResult> Update(Guid uuid, [FromBody] Save.Command model, CancellationToken cancellationToken)
    {
        model.Uuid = uuid;
        model.Mode = "update";
        var id = await Mediator.Send(model, cancellationToken);
        return Ok(ApiResponse.Ok(id));
    }

    // DELETE 
    [HttpDelete("{uuid:guid}")]
    public async Task<IActionResult> Delete(Guid uuid, CancellationToken cancellationToken)
    {
        await Mediator.Send(new Delete.Command { Uuid = uuid }, cancellationToken);
        return Ok(ApiResponse.Ok("ลบข้อมูลแล้ว"));
    }
}
