using Application.Exceptions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Web.Models;

namespace Web.Filters;

// Global exception handling — translates known exceptions into the standard ApiResponse envelope.
public class ApiExceptionFilterAttribute : ExceptionFilterAttribute
{
    public override void OnException(ExceptionContext context)
    {
        context.Result = context.Exception switch
        {
            ValidationException ex => new UnprocessableEntityObjectResult(
                ApiResponse.Fail("Validation Error", ex.Errors.SelectMany(e => e.Value).ToList())),
            NotFoundException ex => new NotFoundObjectResult(
                ApiResponse.Fail(ex.Message)),
            _ => new ObjectResult(ApiResponse.Fail(context.Exception.Message))
            {
                StatusCode = 500,
            },
        };
        context.ExceptionHandled = true;
    }
}
