namespace Domain.Entities;

public class DemoTmp : EntityBase
{
    public long Id { get; set; }
    public string RequestNo { get; set; } = string.Empty;
    public string TitleTh { get; set; } = string.Empty;
    public string? TitleEn { get; set; }
    public string ServiceType { get; set; } = string.Empty;
    public DateOnly? RequestDate { get; set; }
    public string? RefRequestNo { get; set; }
    public string RequestStatus { get; set; } = "PENDING";
    public string? Detail { get; set; }
    public decimal? RefNo { get; set; }
    public bool IsActive { get; set; } = true;
}
