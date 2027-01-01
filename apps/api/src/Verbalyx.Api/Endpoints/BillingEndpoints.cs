// Purpose: Billing endpoints: plan catalog with regional prices, server-side quotes,
// the current user's subscription, honest not-configured checkout, the Stripe webhook
// receiver (signature-verified; Stripe is the billing authority), and admin pricing
// configuration. No endpoint ever fakes a successful payment.
// Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
// ===== Imports =====
using Verbalyx.Api.Data;
using Verbalyx.Api.Domain;
using Verbalyx.Api.Services;
using static Verbalyx.Api.Endpoints.EndpointHelpers;

namespace Verbalyx.Api.Endpoints;

// ===== Types / Interfaces =====
public sealed record CheckoutSessionRequest(
    string PlanId, string CountryCode = "US", string? CurrencyCode = null,
    string[]? DiscountCodes = null, bool StartTrial = false,
    string? SuccessUrl = null, string? CancelUrl = null);

public sealed record PricingConfigRequest(
    int TrialDays, Dictionary<string, int>? PriceOverridesUsdMinor = null,
    BillingDiscount[]? Discounts = null);

// ===== Core Logic =====
public static class BillingEndpoints
{
    public static void Map(RouteGroupBuilder api)
    {
        // ---- Catalog with regional prices for the caller's country ----
        api.MapGet("/billing/plans", (BillingService billing, string? country, string? currency) =>
        {
            var countryCode = string.IsNullOrWhiteSpace(country) ? "US" : country.ToUpperInvariant();
            try
            {
                var plans = billing.Catalog().Select(plan =>
                {
                    var (amount, code, tier) = billing.RegionalPrice(plan, countryCode, currency);
                    return new
                    {
                        plan.Id, plan.Name, plan.Tagline, plan.Interval,
                        basePriceUsdMinor = plan.BasePriceUsdMinor,
                        priceMinor = amount, currency = code, regionalTier = tier,
                        plan.IncludedSeats, plan.Trialable, plan.Features, plan.Quotas,
                        stripePriceEnvVar = plan.StripePriceEnvVar,
                    };
                }).ToArray();
                return Results.Ok(new
                {
                    countryCode,
                    checkoutConfigured = billing.StripeCheckoutConfigured,
                    checkoutNote = billing.StripeCheckoutConfigured
                        ? "Stripe key present; checkout sessions are enabled only in the go-live build (see docs/pricing-model.md)."
                        : $"Checkout is not configured yet: set {BillingConstants.StripeSecretKeyEnvVar} (and the STRIPE_PRICE_* vars) in the environment. No charge can be made until then.",
                    trialDays = billing.Config.TrialDays,
                    plans,
                });
            }
            catch (ArgumentException ex) { return ValidationProblem([ex.Message]); }
        }).WithTags("Billing");

        // ---- Server-side quote (backend defines pricing truth) ----
        api.MapGet("/billing/quote", (HttpContext http, IVerbalyxStore store, BillingService billing,
            string planId, string? country, string? currency, string? discountCodes, bool? startTrial) =>
        {
            var user = CurrentUser(http, store);
            var codes = (discountCodes ?? "").Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
            try
            {
                var quote = billing.Quote(planId,
                    string.IsNullOrWhiteSpace(country) ? "US" : country,
                    currency, codes, startTrial ?? false,
                    billing.SubscriptionFor(user.Id), DateTimeOffset.UtcNow);
                return Results.Ok(quote);
            }
            catch (ArgumentException ex) { return ValidationProblem([ex.Message]); }
        }).WithTags("Billing");

        // ---- Current user's subscription (demo user until real auth) ----
        api.MapGet("/billing/subscription", (HttpContext http, IVerbalyxStore store, BillingService billing) =>
        {
            var user = CurrentUser(http, store);
            var subscription = billing.SubscriptionFor(user.Id);
            var now = DateTimeOffset.UtcNow;
            var live = billing.EntitlementsLive(subscription, now);
            var effectivePlanId = live ? subscription.PlanId : "free";
            return Results.Ok(new
            {
                userId = user.Id, isDemoSeed = user.IsDemoSeed, authMode = "demo",
                demoAuthNote = DemoAuthNote,
                subscription.PlanId, subscription.State, effectivePlanId,
                entitlementsLive = live,
                subscription.PeriodStartUtc, subscription.PeriodEndUtc,
                subscription.TrialEndUtc, subscription.HasUsedTrial, subscription.Seats,
                checkoutConfigured = billing.StripeCheckoutConfigured,
            });
        }).WithTags("Billing");

        // ---- Checkout: honest not-configured until Stripe go-live ----
        // Never returns a fake session or success. When STRIPE_SECRET_KEY is absent
        // the answer is 501 with the exact env vars to set. Even with a key present,
        // this build creates no session: enabling real Checkout (Stripe.net session
        // creation with Price ids, automatic tax, trial and metadata) is the go-live
        // step documented in docs/pricing-model.md, so the state stays honest.
        api.MapPost("/billing/checkout-session", (CheckoutSessionRequest req, HttpContext http,
            IVerbalyxStore store, BillingService billing) =>
        {
            var plan = billing.FindPlan(req.PlanId);
            if (plan is null) return ValidationProblem([$"Unknown plan: {req.PlanId}"]);
            if (plan.Interval == "free")
                return ValidationProblem(["The Free plan needs no checkout."]);
            var user = CurrentUser(http, store);
            var quote = billing.Quote(req.PlanId, req.CountryCode, req.CurrencyCode,
                req.DiscountCodes ?? [], req.StartTrial,
                billing.SubscriptionFor(user.Id), DateTimeOffset.UtcNow);
            var missing = new List<string>();
            if (!billing.StripeCheckoutConfigured) missing.Add(BillingConstants.StripeSecretKeyEnvVar);
            if (plan.StripePriceEnvVar is not null &&
                string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable(plan.StripePriceEnvVar)))
                missing.Add(plan.StripePriceEnvVar);
            return Problem(501, "Checkout is not configured",
                $"No checkout session was created and no charge was made. Quoted total would be {quote.TotalMinor} {quote.Currency} minor units ({quote.DueTodayMinor} due today). " +
                (missing.Count > 0
                    ? $"Set {string.Join(", ", missing)} in the environment (secret manager), then follow the go-live steps in docs/pricing-model.md."
                    : "Stripe env vars are present, but this build does not create Checkout sessions yet; see the go-live steps in docs/pricing-model.md. Subscription state will only change via verified Stripe webhooks."),
                missing.Count > 0 ? missing.Select(m => $"missing env var: {m}").ToList() : null);
        }).WithTags("Billing");

        // ---- Stripe webhook receiver ----
        // Stripe is the billing authority: this is the only path that moves a
        // subscription to active/lifetime. Signature verification is HMAC-SHA256
        // over "{timestamp}.{payload}" with STRIPE_WEBHOOK_SECRET, constant-time
        // comparison, 300-second replay tolerance; bad signatures are rejected.
        api.MapPost("/billing/webhook", async (HttpContext http, BillingService billing) =>
        {
            if (!billing.StripeWebhookConfigured)
                return Problem(501, "Webhook receiver is not configured",
                    $"Set {BillingConstants.StripeWebhookSecretEnvVar} in the environment (secret manager) to enable signature verification. The event was not processed.");
            using var reader = new StreamReader(http.Request.Body);
            var payload = await reader.ReadToEndAsync();
            var signature = http.Request.Headers["Stripe-Signature"].FirstOrDefault();
            if (!billing.VerifyStripeSignature(payload, signature, DateTimeOffset.UtcNow))
                return Problem(400, "Invalid Stripe signature",
                    "Signature verification failed; the event was rejected and no state changed.");
            try
            {
                var outcome = billing.ApplyStripeEvent(payload, DateTimeOffset.UtcNow);
                return Results.Ok(new { received = true, outcome });
            }
            catch (System.Text.Json.JsonException)
            {
                return Problem(400, "Malformed webhook payload", "The event body was not valid JSON; no state changed.");
            }
        }).WithTags("Billing");

        // ---- Admin pricing configuration (in-memory store) ----
        api.MapGet("/admin/pricing", (HttpContext http, IVerbalyxStore store, BillingService billing) =>
            IsAdmin(http, store) ? Results.Ok(billing.Config) : Forbidden()).WithTags("Admin");

        api.MapPut("/admin/pricing", (PricingConfigRequest req, HttpContext http,
            IVerbalyxStore store, BillingService billing) =>
        {
            if (!IsAdmin(http, store)) return Forbidden();
            var errors = new List<string>();
            if (req.TrialDays is < 0 or > 90) errors.Add("trialDays must be 0..90");
            foreach (var (planId, price) in req.PriceOverridesUsdMinor ?? [])
            {
                if (billing.FindPlan(planId) is null) errors.Add($"unknown plan in price overrides: {planId}");
                if (price < 0) errors.Add($"price override for {planId} must not be negative");
                if (planId == "free" && price != 0) errors.Add("the Free plan must stay free");
            }
            foreach (var discount in req.Discounts ?? [])
            {
                if (string.IsNullOrWhiteSpace(discount.Code)) errors.Add("discount code must not be empty");
                if (discount.Kind is not ("percent" or "fixed")) errors.Add($"discount {discount.Code}: kind must be percent or fixed");
                if (discount.Kind == "percent" && discount.Value is < 1 or > 100)
                    errors.Add($"discount {discount.Code}: percent value must be 1..100");
                if (discount.Kind == "fixed" && discount.Value <= 0)
                    errors.Add($"discount {discount.Code}: fixed value must be positive minor units");
                if (discount.ValidUntilUtc <= discount.ValidFromUtc)
                    errors.Add($"discount {discount.Code}: validUntilUtc must be after validFromUtc");
            }
            if (errors.Count > 0) return ValidationProblem(errors);

            var config = new PricingConfig
            {
                TrialDays = req.TrialDays,
                PriceOverridesUsdMinor = req.PriceOverridesUsdMinor ?? [],
                Discounts = [.. req.Discounts ?? []],
            };
            var saved = billing.UpdateConfig(config, CurrentUser(http, store).Id);
            store.AuditLog(CurrentUser(http, store).Id, "admin.pricing.update", "pricing", "config",
                $"trialDays={saved.TrialDays}, overrides={saved.PriceOverridesUsdMinor.Count}, discounts={saved.Discounts.Count}");
            return Results.Ok(saved);
        }).WithTags("Admin");
    }
}
