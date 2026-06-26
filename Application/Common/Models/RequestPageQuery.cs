namespace Application.Common.Models;

/// Base query for paginated list endpoints (sig-hrms style).
/// Page is zero-based; Size defaults to 10.
public abstract class RequestPageQuery
{
    public int Page { get; set; }

    private int _size;
    public int Size
    {
        get => _size == 0 ? 10 : _size;
        set => _size = value;
    }

    public string? Sort { get; set; }
}
