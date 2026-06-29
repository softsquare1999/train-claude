using Application.Common.Options;
using Application.Features.Common.Attachments;
using Microsoft.Extensions.Options;

namespace Application.UnitTests.Features.Common.Attachments;

public class UploadValidatorTests
{
    private static UploadValidator CreateValidator() =>
        new(Options.Create(new FileStorageOptions
        {
            MaxFileSizeBytes = 1024,
            AllowedExtensions = new[] { ".pdf", ".png" },
        }));

    private static Upload.Command ValidCommand() => new()
    {
        OwnerType = "DEMO_TMP",
        OwnerId = 1,
        Content = new byte[] { 1, 2, 3 },
        OriginalFileName = "doc.pdf",
        ContentType = "application/pdf",
        FileSize = 3,
    };

    [Fact]
    public void Validate_WhenValid_Passes()
    {
        CreateValidator().Validate(ValidCommand()).IsValid.Should().BeTrue();
    }

    [Fact]
    public void Validate_WhenFileTooLarge_Fails()
    {
        var cmd = ValidCommand();
        cmd.FileSize = 2048; // exceeds MaxFileSizeBytes (1024)

        var result = CreateValidator().Validate(cmd);

        result.IsValid.Should().BeFalse();
        result.Errors.Should().Contain(e => e.PropertyName == nameof(Upload.Command.FileSize));
    }

    [Fact]
    public void Validate_WhenExtensionNotAllowed_Fails()
    {
        var cmd = ValidCommand();
        cmd.OriginalFileName = "malware.exe";

        CreateValidator().Validate(cmd).IsValid.Should().BeFalse();
    }

    [Fact]
    public void Validate_WhenContentEmpty_Fails()
    {
        var cmd = ValidCommand();
        cmd.Content = Array.Empty<byte>();

        CreateValidator().Validate(cmd).IsValid.Should().BeFalse();
    }

    [Fact]
    public void Validate_WhenOwnerIdMissing_Fails()
    {
        var cmd = ValidCommand();
        cmd.OwnerId = 0;

        CreateValidator().Validate(cmd).IsValid.Should().BeFalse();
    }
}
