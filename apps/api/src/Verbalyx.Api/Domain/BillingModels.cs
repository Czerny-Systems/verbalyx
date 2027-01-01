// Purpose: Billing domain types: plan catalog rows, discounts, subscriptions and the
// admin-editable pricing configuration. Backend defines pricing truth; the web engine
// (apps/web/src/engine/pricing.ts) mirrors these tables for display quotes only.
// Proprietary, All Rights Reserved, Czerny Systems. https://www.czernysystems.com
namespace Verbalyx.Api.Domain;

// ===== Types / Interfaces =====

// One row of the plan catalog. Prices are integer USD minor units (cents);
// float money never appears in billing code.
public sealed class BillingPlan
{
    public string Id { get; set; } = "";                 // free | pro-monthly | pro-yearly | lifetime | family-monthly | family-yearly
    public string Name { get; set; } = "";
    public string Tagline { get; set; } = "";
    public string Interval { get; set; } = "free";       // free | month | year | once
    public int BasePriceUsdMinor { get; set; }
    public int IncludedSeats { get; set; } = 1;
    public bool Trialable { get; set; }
    public string[] Features { get; set; } = [];
    public PlanQuotas Quotas { get; set; } = new();
    // Env var naming the Stripe Price id for this plan at go-live (name only, never a value in code).
    public string? StripePriceEnvVar { get; set; }
}

// Countable limits per plan. -1 means unlimited.
public sealed class PlanQuotas
{
    public int LessonsPerDay { get; set; }
    public int SpeakingScoringPerDay { get; set; }       // per seat on Family
    public int OfflinePacks { get; set; }
    public int Languages { get; set; }
}

// A discount code. Percent value is 1..100; fixed value is minor units of the quote currency.
public sealed class BillingDiscount
{
    public string Code { get; set; } = "";
    public string Kind { get; set; } = "percent";        // percent | fixed
    public int Value { get; set; }
    public DateTimeOffset ValidFromUtc { get; set; }
    public DateTimeOffset ValidUntilUtc { get; set; }
    public string[] PlanIds { get; set; } = [];          // empty = every paid plan
    public bool Stackable { get; set; }
    public int MinSubtotalMinor { get; set; }
    public int? MaxRedemptions { get; set; }
    public int Redemptions { get; set; }
}

// A user's subscription. State mirrors Stripe subscription statuses and only ever
// changes through BillingService transitions, driven by verified Stripe webhooks
// (Stripe is the billing authority) or an explicit admin action. Checkout success
// is never faked: without Stripe configured there is no path to "active".
public sealed class BillingSubscription
{
    public string UserId { get; set; } = "";
    public string PlanId { get; set; } = "free";
    // none | trialing | active | past_due | canceled | expired | lifetime
    public string State { get; set; } = "none";
    public DateTimeOffset? PeriodStartUtc { get; set; }
    public DateTimeOffset? PeriodEndUtc { get; set; }
    public DateTimeOffset? TrialEndUtc { get; set; }
    public bool HasUsedTrial { get; set; }
    public int Seats { get; set; } = 1;
    public string? StripeCustomerId { get; set; }
    public string? StripeSubscriptionId { get; set; }
    public DateTimeOffset UpdatedUtc { get; set; } = DateTimeOffset.UtcNow;
}

// Admin-editable pricing configuration (in-memory store; persisted with the
// PostgreSQL snapshot work, see docs/pricing-model.md go-live steps).
public sealed class PricingConfig
{
    public int TrialDays { get; set; } = 14;
    // Plan id -> USD minor price override. Empty means catalog prices stand.
    public Dictionary<string, int> PriceOverridesUsdMinor { get; set; } = new();
    public List<BillingDiscount> Discounts { get; set; } = [];
    public DateTimeOffset UpdatedUtc { get; set; } = DateTimeOffset.UtcNow;
    public string UpdatedBy { get; set; } = "seed";
}

// One signed line of a quote; amounts are integer minor units.
public sealed record QuoteLineItem(string Kind, string Label, int AmountMinor);

// Server-computed quote. Tax is an estimate; Stripe Tax decides at checkout.
public sealed record BillingQuote(
    string PlanId, string CountryCode, int RegionalTier, string Currency,
    QuoteLineItem[] LineItems, int SubtotalMinor, int DiscountMinor, int TaxMinor,
    bool TaxIsEstimate, bool TaxInclusive, int TotalMinor, int DueTodayMinor,
    int TrialDays, string[] AppliedDiscounts,
    RejectedDiscount[] RejectedDiscounts, string[] Notes);

public sealed record RejectedDiscount(string Code, string Reason);
