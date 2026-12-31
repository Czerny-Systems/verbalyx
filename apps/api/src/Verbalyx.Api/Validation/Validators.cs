// Purpose: Server-side input validation returning problem-details friendly error lists.
using System.Text.RegularExpressions;
namespace Verbalyx.Api.Validation;

// ===== Core Logic =====
public static class Validators
{
    public static List<string> Email(string? email)
    {
        var errors = new List<string>();
        if (string.IsNullOrWhiteSpace(email)) errors.Add("email is required");
        else if (!Regex.IsMatch(email.Trim(), @"^[^@\s]+@[^@\s]+\.[^@\s]+$")) errors.Add("email is invalid");
        else if (email.Length > 254) errors.Add("email is too long");
        return errors;
    }
    public static List<string> Password(string? password)
    {
        var errors = new List<string>();
        if (string.IsNullOrEmpty(password) || password.Length < 8) errors.Add("password must be at least 8 characters");
        if (password is { Length: > 128 }) errors.Add("password is too long");
        return errors;
    }
    public static List<string> Required(string? value, string field, int max = 500)
    {
        var errors = new List<string>();
        if (string.IsNullOrWhiteSpace(value)) errors.Add($"{field} is required");
        else if (value.Length > max) errors.Add($"{field} is too long");
        return errors;
    }
    public static List<string> LanguageCode(string? code)
    {
        var errors = new List<string>();
        if (string.IsNullOrWhiteSpace(code) || !Regex.IsMatch(code, @"^[a-z]{2,3}(-[A-Z]{2})?$")) errors.Add("languageCode must look like 'es' or 'pt-BR'");
        return errors;
    }
    public static List<string> Quality(int quality) => quality is < 0 or > 5 ? ["quality must be between 0 and 5"] : [];
    public static List<string> DuelMode(string? mode) => mode is "cpu" or "pass-and-play" or "championship" ? [] : ["mode must be cpu, pass-and-play or championship"];
    public static List<string> Range(int value, int min, int max, string field) => value < min || value > max ? [$"{field} must be between {min} and {max}"] : [];
    public static (int Page, int PageSize) Paging(int? page, int? pageSize) =>
        (Math.Max(1, page ?? 1), Math.Clamp(pageSize ?? 20, 1, 100));
    public static string NormalizeAnswer(string? value) =>
        string.Join(" ", (value ?? "").Trim().ToLowerInvariant().Trim('.', '!', '?', '¡', '¿').Split(' ', StringSplitOptions.RemoveEmptyEntries));
    public static bool AnswersMatch(string given, string correct) => NormalizeAnswer(given) == NormalizeAnswer(correct);
}
