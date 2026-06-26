using Application.Features.Common;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Web.Controllers;

/// Centralized master-data endpoints shared by all programs.
[AllowAnonymous]
public class CommonController : BaseController
{
    [HttpGet("combobox-get")]
    public async Task<IActionResult> GetCombobox([FromQuery] Combobox.Query model) =>
        Ok(await Mediator.Send(model));
}
