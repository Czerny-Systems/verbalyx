// Purpose: Server-authoritative pricing: plan catalog, regional tiers, currency
// conversion, discounts, tax estimates, quotes, the subscription state machine and
// Stripe webhook verification. Stripe is the billing authority: subscription state
// changes only from signature-verified webhook events (or admin action), and
// checkout reports an honest not-configured state until Stripe env vars exist.
// Secrets are read by env var name only and never logged or returned.
// Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
// ===== Imports =====
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Verbalyx.Api.Domain;

namespace Verbalyx.Api.Services;

// ===== Constants =====
public static class BillingConstants
{
    // Env var NAMES only. Values live in the environment / secret manager.
    public const string StripeSecretKeyEnvVar = "STRIPE_SECRET_KEY";
    public const string StripeWebhookSecretEnvVar = "STRIPE_WEBHOOK_SECRET";
    public const int PastDueGraceDays = 7;
    public const int WebhookTimestampToleranceSeconds = 300; // Stripe's recommended replay window
    public const int Unlimited = -1;
}

// ===== Core Logic =====
public sealed class BillingService
{
    private readonly IConfiguration _configuration;
    private readonly object _gate = new();
    private PricingConfig _config = new();
    private readonly Dictionary<string, BillingSubscription> _subscriptions = new();
    private readonly HashSet<string> _processedWebhookEventIds = new();

    public BillingService(IConfiguration configuration) => _configuration = configuration;

    // ---- Configuration state (honest not-configured reporting) ----

    public bool StripeCheckoutConfigured =>
        !string.IsNullOrWhiteSpace(_configuration[BillingConstants.StripeSecretKeyEnvVar]);

    public bool StripeWebhookConfigured =>
        !string.IsNullOrWhiteSpace(_configuration[BillingConstants.StripeWebhookSecretEnvVar]);

    public PricingConfig Config { get { lock (_gate) return _config; } }

    public PricingConfig UpdateConfig(PricingConfig config, string updatedBy)
    {
        lock (_gate)
        {
            config.UpdatedUtc = DateTimeOffset.UtcNow;
            config.UpdatedBy = updatedBy;
            _config = config;
            return _config;
        }
    }

    // ---- Plan catalog (mirrors apps/web/src/engine/pricing.ts) ----

    private static readonly string[] ProFeatures =
    [
        "core-lessons", "all-languages", "speaking-scoring", "offline-packs",
        "grammar-deep-dives", "culture-notes", "script-trainer", "realtime-duels",
        "leagues", "mistake-review", "ad-free",
    ];

    private static PlanQuotas ProQuotas() => new()
    {
        LessonsPerDay = BillingConstants.Unlimited, SpeakingScoringPerDay = 100,
        OfflinePacks = 8, Languages = 8,
    };

    // Price rationale lives in docs/pricing-model.md. Summary: Pro Monthly $12.99
    // anchor; Pro Yearly $79.99 (~6.2 monthly payments, ~49% saving); Lifetime
    // $199.99 (2.5 yearly payments); Family Monthly $19.99 for six seats;
    // Family Yearly $119.99 ($10.00/month effective).
    public IReadOnlyList<BillingPlan> Catalog()
    {
        var plans = new List<BillingPlan>
        {
            new() { Id = "free", Name = "Free", Tagline = "Start speaking, no card required.",
                Interval = "free", BasePriceUsdMinor = 0, IncludedSeats = 1, Trialable = false,
                Features = ["core-lessons", "speaking-scoring", "leagues"],
                Quotas = new PlanQuotas { LessonsPerDay = 5, SpeakingScoringPerDay = 3, OfflinePacks = 0, Languages = 1 } },
            new() { Id = "pro-monthly", Name = "Pro Monthly", Tagline = "Every language, unlimited lessons, scored speaking.",
                Interval = "month", BasePriceUsdMinor = 1299, IncludedSeats = 1, Trialable = true,
                Features = ProFeatures, Quotas = ProQuotas(), StripePriceEnvVar = "STRIPE_PRICE_PRO_MONTHLY" },
            new() { Id = "pro-yearly", Name = "Pro Yearly", Tagline = "A year of Pro for about six monthly payments.",
                Interval = "year", BasePriceUsdMinor = 7999, IncludedSeats = 1, Trialable = true,
                Features = ProFeatures, Quotas = ProQuotas(), StripePriceEnvVar = "STRIPE_PRICE_PRO_YEARLY" },
            new() { Id = "lifetime", Name = "Lifetime", Tagline = "Pay once, learn for life, every future language included.",
                Interval = "once", BasePriceUsdMinor = 19999, IncludedSeats = 1, Trialable = false,
                Features = [.. ProFeatures, "priority-support"], Quotas = ProQuotas(), StripePriceEnvVar = "STRIPE_PRICE_LIFETIME" },
            new() { Id = "family-monthly", Name = "Family Monthly", Tagline = "Pro for up to six seats under one roof.",
                Interval = "month", BasePriceUsdMinor = 1999, IncludedSeats = 6, Trialable = true,
                Features = [.. ProFeatures, "family-seats"], Quotas = ProQuotas(), StripePriceEnvVar = "STRIPE_PRICE_FAMILY_MONTHLY" },
            new() { Id = "family-yearly", Name = "Family Yearly", Tagline = "A year of Family at $10.00 a month effective.",
                Interval = "year", BasePriceUsdMinor = 11999, IncludedSeats = 6, Trialable = true,
                Features = [.. ProFeatures, "family-seats"], Quotas = ProQuotas(), StripePriceEnvVar = "STRIPE_PRICE_FAMILY_YEARLY" },
        };
        // Admin price overrides win over catalog prices (backend defines truth).
        lock (_gate)
        {
            foreach (var plan in plans)
                if (_config.PriceOverridesUsdMinor.TryGetValue(plan.Id, out var price))
                    plan.BasePriceUsdMinor = price;
        }
        return plans;
    }

    public BillingPlan? FindPlan(string planId) =>
        Catalog().FirstOrDefault(p => p.Id == planId);

    // ---- Regional tiers, currencies, tax (tables mirror the web engine) ----

    private static readonly int[] TierMultiplierBps = [10000, 7000, 4500, 3000];

    private static readonly Dictionary<string, int> CountryTier = new()
    {
        ["US"] = 1, ["CA"] = 1, ["GB"] = 1, ["IE"] = 1, ["DE"] = 1, ["FR"] = 1, ["NL"] = 1,
        ["BE"] = 1, ["LU"] = 1, ["CH"] = 1, ["AT"] = 1, ["DK"] = 1, ["SE"] = 1, ["NO"] = 1,
        ["FI"] = 1, ["AU"] = 1, ["NZ"] = 1, ["JP"] = 1, ["SG"] = 1, ["KR"] = 1, ["IL"] = 1,
        ["AE"] = 1, ["QA"] = 1,
        ["ES"] = 2, ["IT"] = 2, ["PT"] = 2, ["GR"] = 2, ["CZ"] = 2, ["PL"] = 2, ["HU"] = 2,
        ["HR"] = 2, ["SK"] = 2, ["SI"] = 2, ["EE"] = 2, ["LV"] = 2, ["LT"] = 2, ["MT"] = 2,
        ["CY"] = 2, ["TW"] = 2, ["HK"] = 2, ["SA"] = 2, ["KW"] = 2, ["BH"] = 2, ["OM"] = 2,
        ["MX"] = 3, ["BR"] = 3, ["AR"] = 3, ["CL"] = 3, ["CO"] = 3, ["PE"] = 3, ["TR"] = 3,
        ["RO"] = 3, ["BG"] = 3, ["RS"] = 3, ["ZA"] = 3, ["MY"] = 3, ["TH"] = 3, ["CN"] = 3,
        ["RU"] = 3, ["UA"] = 3, ["KZ"] = 3,
        ["IN"] = 4, ["PK"] = 4, ["BD"] = 4, ["LK"] = 4, ["NP"] = 4, ["ID"] = 4, ["PH"] = 4,
        ["VN"] = 4, ["EG"] = 4, ["NG"] = 4, ["KE"] = 4, ["GH"] = 4, ["MA"] = 4, ["DZ"] = 4,
        ["TN"] = 4, ["IQ"] = 4, ["MM"] = 4, ["KH"] = 4, ["ET"] = 4, ["TZ"] = 4,
    };

    // Static snapshot rates (minor units per 1 USD, scaled by 10000). Refresh from a
    // rates provider or replace with per-currency Stripe Prices before go-live.
    private sealed record CurrencyInfo(string Code, int Exponent, long MinorPerUsdScaled);
    private static readonly Dictionary<string, CurrencyInfo> Currencies = new()
    {
        ["USD"] = new("USD", 2, 100L * 10000), ["EUR"] = new("EUR", 2, 92L * 10000),
        ["GBP"] = new("GBP", 2, 79L * 10000), ["CAD"] = new("CAD", 2, 136L * 10000),
        ["AUD"] = new("AUD", 2, 152L * 10000), ["JPY"] = new("JPY", 0, 155L * 10000),
        ["BRL"] = new("BRL", 2, 510L * 10000), ["MXN"] = new("MXN", 2, 1710L * 10000),
        ["INR"] = new("INR", 2, 8350L * 10000), ["PLN"] = new("PLN", 2, 398L * 10000),
        ["ZAR"] = new("ZAR", 2, 1820L * 10000), ["NGN"] = new("NGN", 2, 155000L * 10000),
    };

    private static readonly Dictionary<string, string> CountryCurrency = new()
    {
        ["US"] = "USD", ["CA"] = "CAD", ["GB"] = "GBP", ["AU"] = "AUD", ["NZ"] = "AUD",
        ["JP"] = "JPY", ["DE"] = "EUR", ["FR"] = "EUR", ["ES"] = "EUR", ["IT"] = "EUR",
        ["PT"] = "EUR", ["NL"] = "EUR", ["BE"] = "EUR", ["IE"] = "EUR", ["AT"] = "EUR",
        ["FI"] = "EUR", ["GR"] = "EUR", ["HR"] = "EUR", ["SK"] = "EUR", ["SI"] = "EUR",
        ["EE"] = "EUR", ["LV"] = "EUR", ["LT"] = "EUR", ["MT"] = "EUR", ["CY"] = "EUR",
        ["LU"] = "EUR", ["BR"] = "BRL", ["MX"] = "MXN", ["IN"] = "INR", ["PL"] = "PLN",
        ["ZA"] = "ZAR", ["NG"] = "NGN",
    };

    // Tax estimate table; Stripe Tax is the authority at checkout.
    private sealed record TaxInfo(int RateBps, bool Inclusive, string Label);
    private static readonly Dictionary<string, TaxInfo> TaxRates = new()
    {
        ["US"] = new(0, false, "US sales tax calculated at checkout"),
        ["CA"] = new(500, false, "GST estimate"),
        ["GB"] = new(2000, true, "VAT included (estimate)"),
        ["DE"] = new(1900, true, "VAT included (estimate)"),
        ["FR"] = new(2000, true, "VAT included (estimate)"),
        ["ES"] = new(2100, true, "VAT included (estimate)"),
        ["IT"] = new(2200, true, "VAT included (estimate)"),
        ["NL"] = new(2100, true, "VAT included (estimate)"),
        ["PL"] = new(2300, true, "VAT included (estimate)"),
        ["JP"] = new(1000, true, "Consumption tax included (estimate)"),
        ["AU"] = new(1000, true, "GST included (estimate)"),
        ["IN"] = new(1800, false, "GST estimate"),
        ["BR"] = new(0, false, "Tax calculated at checkout"),
    };

    public int TierFor(string countryCode) =>
        CountryTier.GetValueOrDefault(countryCode.ToUpperInvariant(), 1);

    // USD base -> regional tier -> currency conversion -> charm (.99) rounding.
    public (int AmountMinor, string Currency, int Tier) RegionalPrice(
        BillingPlan plan, string countryCode, string? currencyCode)
    {
        var country = countryCode.ToUpperInvariant();
        var tier = TierFor(country);
        var code = (currencyCode ?? CountryCurrency.GetValueOrDefault(country, "USD")).ToUpperInvariant();
        if (!Currencies.TryGetValue(code, out var currency))
            throw new ArgumentException($"Unknown currency: {code}");
        if (plan.BasePriceUsdMinor == 0) return (0, code, tier);
        var regionalUsd = (int)Math.Round(plan.BasePriceUsdMinor * TierMultiplierBps[tier - 1] / 10000.0);
        var converted = (int)Math.Round(regionalUsd * (double)currency.MinorPerUsdScaled / (100.0 * 10000));
        return (CharmPrice(converted, currency), code, tier);
    }

    private static int CharmPrice(int minor, CurrencyInfo currency)
    {
        if (currency.Exponent != 2 || minor < 100) return minor;
        var lower = (minor - 99) / 100 * 100 + 99;
        var upper = lower + 100;
        return minor - lower >= upper - minor ? upper : lower;
    }

    // ---- Discounts ----

    // Stack rules: at most one non-stackable (best for the customer), then
    // stackables; percent before fixed, each on the remainder, capped at subtotal.
    public (List<(BillingDiscount Discount, int AmountMinor)> Applied,
            List<RejectedDiscount> Rejected, int TotalMinor)
        EvaluateDiscounts(IReadOnlyList<string> codes, string planId, int subtotalMinor, DateTimeOffset now)
    {
        var rejected = new List<RejectedDiscount>();
        var eligible = new List<BillingDiscount>();
        var seen = new HashSet<string>();
        List<BillingDiscount> catalog;
        lock (_gate) catalog = [.. _config.Discounts];

        foreach (var raw in codes)
        {
            var code = raw.Trim().ToUpperInvariant();
            if (code.Length == 0) continue;
            if (!seen.Add(code)) { rejected.Add(new(code, "duplicate code")); continue; }
            var discount = catalog.FirstOrDefault(d => d.Code.ToUpperInvariant() == code);
            if (discount is null) { rejected.Add(new(code, "unknown code")); continue; }
            if (now < discount.ValidFromUtc) { rejected.Add(new(code, "not yet valid")); continue; }
            if (now > discount.ValidUntilUtc) { rejected.Add(new(code, "expired")); continue; }
            if (discount.PlanIds.Length > 0 && !discount.PlanIds.Contains(planId))
            { rejected.Add(new(code, "not valid for this plan")); continue; }
            if (subtotalMinor < discount.MinSubtotalMinor)
            { rejected.Add(new(code, "subtotal below minimum")); continue; }
            if (discount.MaxRedemptions is { } cap && discount.Redemptions >= cap)
            { rejected.Add(new(code, "redemption limit reached")); continue; }
            eligible.Add(discount);
        }

        static int Worth(BillingDiscount d, int baseMinor) => d.Kind == "percent"
            ? (int)Math.Round(baseMinor * Math.Min(100, d.Value) / 100.0)
            : Math.Min(d.Value, baseMinor);

        var chosen = new List<BillingDiscount>();
        var nonStackable = eligible.Where(d => !d.Stackable)
            .OrderByDescending(d => Worth(d, subtotalMinor)).ToList();
        if (nonStackable.Count > 0)
        {
            chosen.Add(nonStackable[0]);
            foreach (var loser in nonStackable.Skip(1))
                rejected.Add(new(loser.Code, "cannot combine with another non-stackable code"));
        }
        chosen.AddRange(eligible.Where(d => d.Stackable));

        var ordered = chosen.Where(d => d.Kind == "percent").OrderByDescending(d => d.Value)
            .Concat(chosen.Where(d => d.Kind != "percent").OrderByDescending(d => d.Value));
        var applied = new List<(BillingDiscount, int)>();
        var remainder = subtotalMinor;
        foreach (var discount in ordered)
        {
            var amount = Math.Min(Worth(discount, remainder), remainder);
            if (amount <= 0) { rejected.Add(new(discount.Code, "no value on this subtotal")); continue; }
            applied.Add((discount, amount));
            remainder -= amount;
        }
        return (applied, rejected, subtotalMinor - remainder);
    }

    // ---- Subscriptions and the state machine ----

    public BillingSubscription SubscriptionFor(string userId)
    {
        lock (_gate)
        {
            if (!_subscriptions.TryGetValue(userId, out var subscription))
            {
                subscription = new BillingSubscription { UserId = userId };
                _subscriptions[userId] = subscription;
            }
            return subscription;
        }
    }

    // Allowed transitions; guards (trial reuse, late reactivation) in TryTransition.
    private static readonly Dictionary<string, Dictionary<string, string>> Transitions = new()
    {
        ["none"] = new() { ["start_trial"] = "trialing", ["checkout_completed"] = "active", ["purchase_lifetime"] = "lifetime" },
        ["trialing"] = new() { ["trial_ended_paid"] = "active", ["trial_ended_unpaid"] = "expired", ["payment_failed"] = "past_due", ["cancel"] = "canceled", ["purchase_lifetime"] = "lifetime" },
        ["active"] = new() { ["payment_failed"] = "past_due", ["cancel"] = "canceled", ["purchase_lifetime"] = "lifetime", ["refund"] = "expired" },
        ["past_due"] = new() { ["payment_succeeded"] = "active", ["grace_expired"] = "expired", ["cancel"] = "canceled", ["purchase_lifetime"] = "lifetime" },
        ["canceled"] = new() { ["reactivate"] = "active", ["period_ended"] = "expired", ["purchase_lifetime"] = "lifetime" },
        ["expired"] = new() { ["start_trial"] = "trialing", ["checkout_completed"] = "active", ["purchase_lifetime"] = "lifetime" },
        ["lifetime"] = new() { ["refund"] = "expired" },
    };

    public (bool Ok, string Reason) TryTransition(BillingSubscription subscription, string evt, DateTimeOffset now)
    {
        lock (_gate)
        {
            if (!Transitions.TryGetValue(subscription.State, out var moves) ||
                !moves.TryGetValue(evt, out var next))
                return (false, $"{evt} is not allowed from {subscription.State}");
            if (evt == "start_trial" && subscription.HasUsedTrial)
                return (false, "trial already used on this account");
            if (evt == "reactivate" && (subscription.PeriodEndUtc is null || now >= subscription.PeriodEndUtc))
                return (false, "period already ended; start a new subscription");
            subscription.State = next;
            if (evt == "start_trial") subscription.HasUsedTrial = true;
            subscription.UpdatedUtc = now;
            return (true, "ok");
        }
    }

    public bool EntitlementsLive(BillingSubscription subscription, DateTimeOffset now) =>
        subscription.State switch
        {
            "lifetime" or "active" => true,
            "trialing" => subscription.TrialEndUtc is null || now < subscription.TrialEndUtc,
            "past_due" => subscription.PeriodEndUtc is null ||
                          now < subscription.PeriodEndUtc.Value.AddDays(BillingConstants.PastDueGraceDays),
            "canceled" => subscription.PeriodEndUtc is not null && now < subscription.PeriodEndUtc,
            _ => false,
        };

    // ---- Quote ----

    public BillingQuote Quote(string planId, string countryCode, string? currencyCode,
        IReadOnlyList<string> discountCodes, bool startTrial, BillingSubscription subscription,
        DateTimeOffset now)
    {
        var plan = FindPlan(planId) ?? throw new ArgumentException($"Unknown plan: {planId}");
        var notes = new List<string>();
        var (subtotal, currency, tier) = RegionalPrice(plan, countryCode, currencyCode);
        var lineItems = new List<QuoteLineItem>
        {
            new("plan", plan.Interval == "free" ? $"{plan.Name} (free)"
                : plan.IncludedSeats > 1 ? $"{plan.Name}, up to {plan.IncludedSeats} seats" : plan.Name,
                subtotal),
        };
        if (tier > 1) notes.Add($"Regional pricing tier {tier} applied.");
        if (currency != "USD")
            notes.Add("Converted from USD at a snapshot rate; final charge currency is set at checkout.");

        var (applied, rejected, discountTotal) =
            EvaluateDiscounts(discountCodes, plan.Id, subtotal, now);
        foreach (var (discount, amount) in applied)
            lineItems.Add(new QuoteLineItem("discount", $"Discount {discount.Code}", -amount));

        var taxable = subtotal - discountTotal;
        var tax = TaxRates.GetValueOrDefault(countryCode.ToUpperInvariant(),
            new TaxInfo(0, false, "Tax calculated at checkout"));
        var taxMinor = tax.Inclusive
            ? (int)Math.Round(taxable * (double)tax.RateBps / (10000 + tax.RateBps))
            : (int)Math.Round(taxable * tax.RateBps / 10000.0);
        if (taxMinor > 0 && !tax.Inclusive)
            lineItems.Add(new QuoteLineItem("tax", tax.Label, taxMinor));
        else if (taxMinor > 0)
            notes.Add($"{tax.Label}: {taxMinor} minor units of the total is tax.");
        notes.Add("Tax shown is an estimate. Stripe Tax calculates the final tax at checkout.");
        var total = tax.Inclusive ? taxable : taxable + taxMinor;

        var trialDays = 0;
        if (startTrial)
        {
            string? refusal =
                !plan.Trialable ? "plan has no trial" :
                subscription.HasUsedTrial ? "trial already used on this account" :
                subscription.State is "active" or "lifetime" ? "already subscribed" : null;
            if (refusal is null)
            {
                trialDays = Config.TrialDays;
                notes.Add($"{trialDays}-day free trial: nothing due today, first charge when the trial ends unless canceled.");
            }
            else notes.Add($"Trial not applied: {refusal}.");
        }

        return new BillingQuote(plan.Id, countryCode.ToUpperInvariant(), tier, currency,
            [.. lineItems], subtotal, discountTotal, taxMinor, true, tax.Inclusive,
            total, trialDays > 0 ? 0 : total, trialDays,
            [.. applied.Select(a => a.Discount.Code)], [.. rejected], [.. notes]);
    }

    // ---- Stripe webhook verification and event handling ----

    // Verifies a Stripe-Signature header: HMAC-SHA256 over "{timestamp}.{payload}"
    // with the webhook signing secret, constant-time comparison, and a timestamp
    // tolerance against replay. The secret value is never logged or returned.
    public bool VerifyStripeSignature(string payload, string? signatureHeader, DateTimeOffset now)
    {
        var secret = _configuration[BillingConstants.StripeWebhookSecretEnvVar];
        if (string.IsNullOrWhiteSpace(secret) || string.IsNullOrWhiteSpace(signatureHeader))
            return false;

        string? timestamp = null;
        var signatures = new List<string>();
        foreach (var part in signatureHeader.Split(','))
        {
            var pair = part.Split('=', 2);
            if (pair.Length != 2) continue;
            if (pair[0].Trim() == "t") timestamp = pair[1].Trim();
            else if (pair[0].Trim() == "v1") signatures.Add(pair[1].Trim());
        }
        if (timestamp is null || signatures.Count == 0 ||
            !long.TryParse(timestamp, out var unixSeconds))
            return false;
        var age = Math.Abs(now.ToUnixTimeSeconds() - unixSeconds);
        if (age > BillingConstants.WebhookTimestampToleranceSeconds) return false;

        using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(secret));
        var expected = Convert.ToHexString(
            hmac.ComputeHash(Encoding.UTF8.GetBytes($"{timestamp}.{payload}"))).ToLowerInvariant();
        var expectedBytes = Encoding.UTF8.GetBytes(expected);
        return signatures.Any(signature =>
        {
            var candidate = Encoding.UTF8.GetBytes(signature.ToLowerInvariant());
            return candidate.Length == expectedBytes.Length &&
                   CryptographicOperations.FixedTimeEquals(candidate, expectedBytes);
        });
    }

    // Applies one verified Stripe event. Idempotent by event id: a redelivered
    // event is acknowledged without re-applying. Returns a short outcome label.
    public string ApplyStripeEvent(string payload, DateTimeOffset now)
    {
        using var document = JsonDocument.Parse(payload);
        var root = document.RootElement;
        var eventId = root.TryGetProperty("id", out var idEl) ? idEl.GetString() ?? "" : "";
        var type = root.TryGetProperty("type", out var typeEl) ? typeEl.GetString() ?? "" : "";
        lock (_gate)
        {
            if (eventId.Length > 0 && !_processedWebhookEventIds.Add(eventId))
                return "duplicate-ignored";
        }

        if (!root.TryGetProperty("data", out var data) ||
            !data.TryGetProperty("object", out var obj))
            return "ignored-no-object";

        // Checkout sessions and subscriptions carry our user/plan in metadata,
        // set when the session is created at go-live.
        string? Meta(string key) =>
            obj.TryGetProperty("metadata", out var meta) &&
            meta.TryGetProperty(key, out var value) ? value.GetString() : null;
        var userId = Meta("userId");
        var planId = Meta("planId");

        switch (type)
        {
            case "checkout.session.completed":
            {
                if (userId is null || planId is null || FindPlan(planId) is null)
                    return "ignored-missing-metadata";
                var subscription = SubscriptionFor(userId);
                subscription.PlanId = planId;
                subscription.StripeCustomerId =
                    obj.TryGetProperty("customer", out var customer) ? customer.GetString() : null;
                subscription.StripeSubscriptionId =
                    obj.TryGetProperty("subscription", out var sub) ? sub.GetString() : null;
                var evt = planId == "lifetime" ? "purchase_lifetime" : "checkout_completed";
                var (ok, reason) = TryTransition(subscription, evt, now);
                return ok ? $"applied:{evt}" : $"rejected:{reason}";
            }
            case "customer.subscription.updated":
            case "customer.subscription.deleted":
            {
                var target = FindByStripeSubscription(obj);
                if (target is null) return "ignored-unknown-subscription";
                var status = type.EndsWith("deleted") ? "canceled"
                    : obj.TryGetProperty("status", out var statusEl) ? statusEl.GetString() : null;
                return ApplyStripeStatus(target, status, now);
            }
            case "invoice.payment_failed":
            {
                var target = FindByStripeSubscription(obj);
                if (target is null) return "ignored-unknown-subscription";
                var (ok, reason) = TryTransition(target, "payment_failed", now);
                return ok ? "applied:payment_failed" : $"rejected:{reason}";
            }
            case "invoice.paid":
            {
                var target = FindByStripeSubscription(obj);
                if (target is null) return "ignored-unknown-subscription";
                if (target.State == "trialing")
                {
                    var (okTrial, reasonTrial) = TryTransition(target, "trial_ended_paid", now);
                    return okTrial ? "applied:trial_ended_paid" : $"rejected:{reasonTrial}";
                }
                var (ok, reason) = TryTransition(target, "payment_succeeded", now);
                return ok ? "applied:payment_succeeded" : $"rejected:{reason}";
            }
            default:
                return "ignored-unhandled-type";
        }
    }

    private BillingSubscription? FindByStripeSubscription(JsonElement obj)
    {
        // Subscription objects carry their own id; invoices reference it.
        var stripeId = obj.TryGetProperty("object", out var kind) && kind.GetString() == "subscription"
            ? obj.TryGetProperty("id", out var id) ? id.GetString() : null
            : obj.TryGetProperty("subscription", out var sub) ? sub.GetString() : null;
        if (stripeId is null) return null;
        lock (_gate)
            return _subscriptions.Values.FirstOrDefault(s => s.StripeSubscriptionId == stripeId);
    }

    private string ApplyStripeStatus(BillingSubscription subscription, string? status, DateTimeOffset now)
    {
        // Stripe remains the authority: mirror its status through our guards.
        var evt = status switch
        {
            "active" => subscription.State == "trialing" ? "trial_ended_paid" : "payment_succeeded",
            "trialing" => "start_trial",
            "past_due" or "unpaid" => "payment_failed",
            "canceled" => subscription.State == "canceled" ? "period_ended" : "cancel",
            "incomplete_expired" => "grace_expired",
            _ => null,
        };
        if (evt is null) return $"ignored-status:{status}";
        if (subscription.State == "active" && evt == "payment_succeeded") return "already-active";
        var (ok, reason) = TryTransition(subscription, evt, now);
        return ok ? $"applied:{evt}" : $"rejected:{reason}";
    }
}
