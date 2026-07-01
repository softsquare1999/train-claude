using FluentValidation;

namespace Application.Features.Demo.DEMO01;

public class SaveValidator : AbstractValidator<Save.Command>
{
    private static readonly string[] AllowedRequestStatuses = ["PENDING", "APPROVED", "REJECTED"];

    public SaveValidator()
    {
        RuleFor(x => x.TitleTh).NotEmpty().MaximumLength(255);
        RuleFor(x => x.TitleEn).MaximumLength(255);
        RuleFor(x => x.ServiceType).NotEmpty().MaximumLength(50);
        RuleFor(x => x.RequestStatus).NotEmpty().Must(s => AllowedRequestStatuses.Contains(s))
            .WithMessage($"RequestStatus must be one of: {string.Join(", ", AllowedRequestStatuses)}.");
        RuleFor(x => x.RefRequestNo).MaximumLength(50);
        RuleFor(x => x.Detail).MaximumLength(2000);
        RuleFor(x => x.Uuid).NotNull()
            .When(x => string.Equals(x.Mode, "update", StringComparison.OrdinalIgnoreCase))
            .WithMessage("Uuid is required when updating.");
    }
}
