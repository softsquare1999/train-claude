namespace Application.Interfaces;

public interface ICurrentUserAccessor
{
    string? GetCurrentUsername();
    string? GetCurrentEmail();
}
