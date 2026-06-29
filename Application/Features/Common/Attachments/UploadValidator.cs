using Application.Common.Options;
using FluentValidation;
using Microsoft.Extensions.Options;

namespace Application.Features.Common.Attachments;

public class UploadValidator : AbstractValidator<Upload.Command>
{
    public UploadValidator(IOptions<FileStorageOptions> options)
    {
        var opt = options.Value;

        RuleFor(x => x.OwnerType).NotEmpty().WithMessage("OwnerType is required.");
        RuleFor(x => x.OwnerId).GreaterThan(0).WithMessage("OwnerId must be greater than 0.");
        RuleFor(x => x.OriginalFileName).NotEmpty().WithMessage("File name is required.");

        RuleFor(x => x.Content)
            .Must(c => c is { Length: > 0 })
            .WithMessage("File content is empty.");

        RuleFor(x => x.FileSize)
            .GreaterThan(0)
            .LessThanOrEqualTo(opt.MaxFileSizeBytes)
            .WithMessage($"File size exceeds the limit of {opt.MaxFileSizeBytes} bytes.");

        RuleFor(x => x.OriginalFileName)
            .Must(name => IsAllowedExtension(name, opt.AllowedExtensions))
            .When(x => !string.IsNullOrWhiteSpace(x.OriginalFileName))
            .WithMessage(x => $"File type \"{Path.GetExtension(x.OriginalFileName)}\" is not allowed. Allowed: {string.Join(", ", opt.AllowedExtensions)}");
    }

    private static bool IsAllowedExtension(string fileName, string[] allowed)
    {
        if (allowed is null || allowed.Length == 0) return true;
        var ext = Path.GetExtension(fileName);
        return allowed.Any(a => string.Equals(a, ext, StringComparison.OrdinalIgnoreCase));
    }
}
