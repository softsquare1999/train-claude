namespace Application.Common.Models;

/// Standard paginated response: rows for the current page + total count.
public class PageDto
{
    public IEnumerable<dynamic> Rows { get; set; } = [];
    public long Count { get; set; }
}
