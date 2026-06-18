using Application.Exceptions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace Web.Filters;

public class ApiExceptionFilterAttribute : ExceptionFilterAttribute
{
    public override void OnException(ExceptionContext context)
    {
        context.Result = context.Exception switch
        {
            ValidationException ex => new UnprocessableEntityObjectResult(
                new { title = "Validation Error", errors = ex.Errors }),
            NotFoundException ex => new NotFoundObjectResult(
                new { title = "Not Found", detail = ex.Message }),
            _ => new ObjectResult(new { title = "Server Error", detail = context.Exception.Message })
                { StatusCode = 500 }
        };
        context.ExceptionHandled = true;
    }
}
