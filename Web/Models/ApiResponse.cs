namespace Web.Models;

// Standard envelope returned by every JSON endpoint (see CONTRIBUTING.md §4).
public class ApiResponse<T>
{
    public bool Success { get; set; }
    public T? Data { get; set; }
    public string? Message { get; set; }
    public List<string>? Errors { get; set; }

    public static ApiResponse<T> Ok(T data, string? message = null)
        => new() { Success = true, Data = data, Message = message };

    public static ApiResponse<T> Fail(string message, List<string>? errors = null)
        => new() { Success = false, Message = message, Errors = errors };
}

// Convenience factories so callers can write ApiResponse.Ok(...) without repeating the type argument.
public static class ApiResponse
{
    public static ApiResponse<T> Ok<T>(T data, string? message = null) => ApiResponse<T>.Ok(data, message);

    // Success without payload (e.g. DELETE).
    public static ApiResponse<object?> Ok(string? message = null) => ApiResponse<object?>.Ok(null, message);

    public static ApiResponse<object?> Fail(string message, List<string>? errors = null)
        => ApiResponse<object?>.Fail(message, errors);
}
