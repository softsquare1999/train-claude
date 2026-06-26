namespace Domain.Entities;

public enum RowState
{
    Normal,
    Add,
    Edit,
    Delete,
}


public abstract class EntityBase
{
    public Guid Uuid { get; set; } = Guid.NewGuid();

    public string? CreatedBy { get; private set; }
    public DateTime? CreatedDate { get; private set; }
    public string? CreatedProgram { get; set; }
    public string? UpdatedBy { get; private set; }
    public DateTime? UpdatedDate { get; private set; }
    public string? UpdatedProgram { get; set; }

    public void CreateAudit(string? user, string? program)
    {
        CreatedBy = user;
        CreatedDate = DateTime.UtcNow;
        CreatedProgram = program;
    }

    public void UpdateAudit(string? user, string? program)
    {
        UpdatedBy = user;
        UpdatedDate = DateTime.UtcNow;
        UpdatedProgram = program;
    }
}
