using Application.Features.Demo.DEMO01;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Web.Controllers.Demo;

// [Authorize(Roles = "DEMO01")]
[AllowAnonymous]
public class Demo01Controller : BaseController
{
    [HttpGet("find-demo-tmp-get")]
    public async Task<IActionResult> GetDemoTmp([FromQuery] List.Query model)
    {
        var result = await Mediator.Send(model);
        return Ok(result);
    }

    [HttpGet("find-demo-tmp-by-id-get")]
    public async Task<IActionResult> GetDemoTmpById([FromQuery] Detail.Query model)
    {
        var result = await Mediator.Send(model);
        return Ok(result);
    }

    [HttpPost("save")]
    public async Task<IActionResult> Save([FromBody] Save.Command model) =>
        Ok(await Mediator.Send(model));

    [HttpDelete("delete-demo-tmp-by-id-get")]
    public async Task<IActionResult> DeleteDemoTmp([FromQuery] Guid uuid)
    {
        await Mediator.Send(new Delete.Command { Uuid = uuid });
        return NoContent();
    }
}
