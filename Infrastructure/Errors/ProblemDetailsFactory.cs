using Application.Exceptions;
using Microsoft.AspNetCore.Mvc;

namespace Infrastructure.Errors;

public static class ProblemDetailsFactory
{
    public static ProblemDetails FromValidationException(ValidationException ex)
        => new() { Title = "Validation Error", Status = 422, Extensions = { ["errors"] = ex.Errors } };

    public static ProblemDetails FromNotFoundException(NotFoundException ex)
        => new() { Title = "Not Found", Status = 404, Detail = ex.Message };
}
