/**
 * Verbalyx pricing engine — pure, data-driven, integer money math.
 *
 * Purpose: one catalog of plans, entitlements, quotas, regional tiers,
 * currencies, discounts, trials, proration, tax estimates and the
 * subscription state machine, shared by the pricing page and mirrored by
 * the API (apps/api BillingService), which remains the source of truth.
 * Proprietary, All Rights Reserved, Czerny Systems.
 * Canonical site: https://www.czernysystems.com
 *
 * Honesty rules baked in:
 * - All money is integer minor units (cents). No float money ever leaves
 *   this module; every multiplication rounds once, explicitly.
 * - Currency rates are a labelled static snapshot, not a live feed. They
 *   must be refreshed from a rates provider (or replaced by Stripe Price
 *   objects per currency) before real checkout opens.
 * - Tax figures are estimates from a small rate table. Stripe Tax is the
 *   authority at checkout; quotes say so via `taxIsEstimate: true`.
 * - Nothing here pretends a payment happened. Checkout state only changes
 *   through the subscription state machine, driven by verified Stripe
 *   webhooks on the server.
 */

// ===== Constants =====

/** Milliseconds in one day; trial and quota math is day based. */
export const DAY_MS = 86_400_000;
/** Free-trial length for trialable paid plans, in days. */
export const TRIAL_DAYS = 14;
/** Days a past_due subscription keeps entitlements while payment retries. */
export const PAST_DUE_GRACE_DAYS = 7;
/** Launch languages in the catalogue (see docs/adr/0006). */
export const LAUNCH_LANGUAGE_COUNT = 8;
/** Seats included in every Family plan. */
export const FAMILY_INCLUDED_SEATS = 6;
/** Sentinel for "no quota cap" in quota tables. */
export const UNLIMITED = -1;

// ===== Types / Interfaces =====

/** Billing cadence of a plan. `once` is the Lifetime one-time purchase. */
export type BillingInterval = 'free' | 'month' | 'year' | 'once';

/** Stable plan identifiers; also the keys used by Stripe Price metadata. */
export type PlanId =
  | 'free'
  | 'pro-monthly'
  | 'pro-yearly'
  | 'lifetime'
  | 'family-monthly'
  | 'family-yearly';

/** Every gateable capability in the product. */
export type FeatureKey =
  | 'core-lessons'
  | 'all-languages'
  | 'speaking-scoring'
  | 'offline-packs'
  | 'grammar-deep-dives'
  | 'culture-notes'
  | 'script-trainer'
  | 'realtime-duels'
  | 'leagues'
  | 'mistake-review'
  | 'ad-free'
  | 'family-seats'
  | 'priority-support';

/** Countable daily/total limits. `UNLIMITED` (-1) means no cap. */
export interface PlanQuotas {
  /** Lessons that may be started per UTC day. */
  lessonsPerDay: number;
  /** Server-side speaking-scoring calls per UTC day (per seat on Family). */
  speakingScoringPerDay: number;
  /** Offline language packs that may be downloaded at once. */
  offlinePacks: number;
  /** Distinct languages that may be studied concurrently. */
  languages: number;
}

/** One row of the plan catalog. Prices are USD minor units (cents). */
export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  interval: BillingInterval;
  /** Base price in USD minor units before regional/currency adjustment. */
  basePriceUsdMinor: number;
  /** Seats covered by the price (1 except Family). */
  includedSeats: number;
  /** Whether a free trial may start on this plan. */
  trialable: boolean;
  features: readonly FeatureKey[];
  quotas: PlanQuotas;
  /** Env var naming the Stripe Price id for this plan at go-live. */
  stripePriceEnvVar: string | null;
}

/** Regional pricing tier: a multiplier applied to the USD base price. */
export interface RegionalTier {
  tier: 1 | 2 | 3 | 4;
  /** Multiplier in basis points (10000 = full price) to stay integer. */
  multiplierBps: number;
  label: string;
}

/** A supported display/charge currency. */
export interface Currency {
  code: string;
  /** Minor units per major unit exponent (2 = cents, 0 = yen). */
  exponent: number;
  symbol: string;
  /**
   * Static snapshot: minor units of this currency per 1 USD major unit,
   * scaled by 10000. Refresh from a rates provider before go-live.
   */
  minorPerUsdScaled: number;
}

/** A discount code definition. */
export interface Discount {
  code: string;
  kind: 'percent' | 'fixed';
  /** Percent 1..100 for `percent`; minor units of quote currency for `fixed`. */
  value: number;
  /** Inclusive validity window, epoch ms. */
  validFrom: number;
  validUntil: number;
  /** Plans the code applies to; empty means every paid plan. */
  planIds: readonly PlanId[];
  /** Whether it may combine with other discounts. */
  stackable: boolean;
  /** Minimum subtotal (minor units) required, 0 for none. */
  minSubtotalMinor: number;
  /** Redemption cap; null means uncapped. */
  maxRedemptions: number | null;
  redemptions: number;
}

/** Subscription lifecycle states (mirrors Stripe subscription statuses). */
export type SubscriptionState =
  | 'none'
  | 'trialing'
  | 'active'
  | 'past_due'
  | 'canceled'
  | 'expired'
  | 'lifetime';

/** Events that can move a subscription between states. */
export type SubscriptionEvent =
  | 'start_trial'
  | 'checkout_completed'
  | 'purchase_lifetime'
  | 'payment_succeeded'
  | 'payment_failed'
  | 'trial_ended_paid'
  | 'trial_ended_unpaid'
  | 'cancel'
  | 'reactivate'
  | 'period_ended'
  | 'grace_expired'
  | 'refund';

/** A user's subscription as the client knows it (server is authority). */
export interface Subscription {
  userId: string;
  planId: PlanId;
  state: SubscriptionState;
  /** Current paid/trial period bounds, epoch ms; null for free/lifetime. */
  periodStart: number | null;
  periodEnd: number | null;
  trialEnd: number | null;
  /** True once a trial has ever been used; trials are once per account. */
  hasUsedTrial: boolean;
  seats: number;
}

/** Per-day usage counters, reset on UTC day change. */
export interface Usage {
  /** UTC date key, `YYYY-MM-DD`. */
  dayKey: string;
  lessonsToday: number;
  speakingScoringToday: number;
}

/** One line of a quote; amounts are signed integer minor units. */
export interface QuoteLineItem {
  kind: 'plan' | 'discount' | 'tax' | 'credit' | 'proration';
  label: string;
  amountMinor: number;
}

/** Result of `quote()`. */
export interface Quote {
  planId: PlanId;
  countryCode: string;
  regionalTier: number;
  currency: string;
  lineItems: QuoteLineItem[];
  subtotalMinor: number;
  discountMinor: number;
  taxMinor: number;
  /** Tax is always an estimate here; Stripe Tax decides at checkout. */
  taxIsEstimate: true;
  /** True when tax is already inside the displayed price (VAT regions). */
  taxInclusive: boolean;
  totalMinor: number;
  /** Amount due today; 0 when a trial starts. */
  dueTodayMinor: number;
  trialDays: number;
  appliedDiscounts: string[];
  rejectedDiscounts: { code: string; reason: string }[];
  notes: string[];
}

// ===== Plan catalog (data-driven) =====

const PRO_FEATURES: readonly FeatureKey[] = [
  'core-lessons', 'all-languages', 'speaking-scoring', 'offline-packs',
  'grammar-deep-dives', 'culture-notes', 'script-trainer', 'realtime-duels',
  'leagues', 'mistake-review', 'ad-free',
];

const PRO_QUOTAS: PlanQuotas = {
  lessonsPerDay: UNLIMITED,
  speakingScoringPerDay: 100,
  offlinePacks: LAUNCH_LANGUAGE_COUNT,
  languages: LAUNCH_LANGUAGE_COUNT,
};

/**
 * The catalog. Price rationale (no market statistics are claimed):
 * - Pro monthly $12.99 is the anchor: a round consumer price point that
 *   keeps a month of unlimited lessons plus 100 scored speaking attempts a
 *   day comfortably above per-user speech-scoring and hosting cost.
 * - Pro yearly $79.99 is about 6.2 monthly payments, so committing for a
 *   year saves roughly 49% against twelve monthly payments; the discount
 *   buys retention and one transaction instead of twelve.
 * - Lifetime $199.99 is 2.5 yearly payments: a committed learner breaks
 *   even in year three, and Czerny Systems trades long-tail subscription
 *   revenue for upfront cash and goodwill. It is deliberately not cheap.
 * - Family monthly $19.99 is about 1.54 Pro seats for up to six seats, so
 *   a household of two already saves against two Pro plans.
 * - Family yearly $119.99 is 6.0 Family-monthly payments ($10.00/month
 *   effective), the same yearly-commitment logic as Pro.
 */
export const PLAN_CATALOG: readonly Plan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Start speaking, no card required.',
    interval: 'free',
    basePriceUsdMinor: 0,
    includedSeats: 1,
    trialable: false,
    features: ['core-lessons', 'speaking-scoring', 'leagues'],
    quotas: { lessonsPerDay: 5, speakingScoringPerDay: 3, offlinePacks: 0, languages: 1 },
    stripePriceEnvVar: null,
  },
  {
    id: 'pro-monthly',
    name: 'Pro Monthly',
    tagline: 'Every language, unlimited lessons, scored speaking.',
    interval: 'month',
    basePriceUsdMinor: 1299,
    includedSeats: 1,
    trialable: true,
    features: PRO_FEATURES,
    quotas: PRO_QUOTAS,
    stripePriceEnvVar: 'STRIPE_PRICE_PRO_MONTHLY',
  },
  {
    id: 'pro-yearly',
    name: 'Pro Yearly',
    tagline: 'A year of Pro for about six monthly payments.',
    interval: 'year',
    basePriceUsdMinor: 7999,
    includedSeats: 1,
    trialable: true,
    features: PRO_FEATURES,
    quotas: PRO_QUOTAS,
    stripePriceEnvVar: 'STRIPE_PRICE_PRO_YEARLY',
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    tagline: 'Pay once, learn for life, every future language included.',
    interval: 'once',
    basePriceUsdMinor: 19999,
    includedSeats: 1,
    trialable: false,
    features: [...PRO_FEATURES, 'priority-support'],
    quotas: PRO_QUOTAS,
    stripePriceEnvVar: 'STRIPE_PRICE_LIFETIME',
  },
  {
    id: 'family-monthly',
    name: 'Family Monthly',
    tagline: 'Pro for up to six seats under one roof.',
    interval: 'month',
    basePriceUsdMinor: 1999,
    includedSeats: FAMILY_INCLUDED_SEATS,
    trialable: true,
    features: [...PRO_FEATURES, 'family-seats'],
    quotas: PRO_QUOTAS,
    stripePriceEnvVar: 'STRIPE_PRICE_FAMILY_MONTHLY',
  },
  {
    id: 'family-yearly',
    name: 'Family Yearly',
    tagline: 'A year of Family at $10.00 a month effective.',
    interval: 'year',
    basePriceUsdMinor: 11999,
    includedSeats: FAMILY_INCLUDED_SEATS,
    trialable: true,
    features: [...PRO_FEATURES, 'family-seats'],
    quotas: PRO_QUOTAS,
    stripePriceEnvVar: 'STRIPE_PRICE_FAMILY_YEARLY',
  },
];

/** Look up a plan by id; throws on an unknown id (programmer error). */
export function getPlan(planId: PlanId): Plan {
  const plan = PLAN_CATALOG.find((p) => p.id === planId);
  if (!plan) throw new Error(`Unknown plan: ${planId}`);
  return plan;
}

/** Effective monthly price of a plan in USD minor units (display only). */
export function effectiveMonthlyUsdMinor(plan: Plan): number {
  if (plan.interval === 'year') return Math.round(plan.basePriceUsdMinor / 12);
  if (plan.interval === 'month') return plan.basePriceUsdMinor;
  return 0; // free and one-time plans have no monthly equivalent
}

/** Saving of yearly vs twelve monthly payments, in basis points. */
export function yearlySavingBps(monthly: Plan, yearly: Plan): number {
  const twelveMonths = monthly.basePriceUsdMinor * 12;
  if (twelveMonths === 0) return 0;
  return Math.round(((twelveMonths - yearly.basePriceUsdMinor) * 10000) / twelveMonths);
}

// ===== Regional pricing tiers =====

/**
 * Tiers scale the USD base price so the same plan is not priced out of
 * reach where incomes and currencies differ. Assignment is a deliberate,
 * reviewable table, not a live index; unknown countries default to tier 1
 * (full price) so no discount is granted without a decision.
 */
export const REGIONAL_TIERS: readonly RegionalTier[] = [
  { tier: 1, multiplierBps: 10000, label: 'Standard' },
  { tier: 2, multiplierBps: 7000, label: 'Reduced' },
  { tier: 3, multiplierBps: 4500, label: 'Emerging' },
  { tier: 4, multiplierBps: 3000, label: 'Access' },
];

/** ISO 3166-1 alpha-2 country code to regional tier. */
export const COUNTRY_TIER: Readonly<Record<string, 1 | 2 | 3 | 4>> = {
  // Tier 1 — standard price.
  US: 1, CA: 1, GB: 1, IE: 1, DE: 1, FR: 1, NL: 1, BE: 1, LU: 1, CH: 1,
  AT: 1, DK: 1, SE: 1, NO: 1, FI: 1, AU: 1, NZ: 1, JP: 1, SG: 1, KR: 1,
  IL: 1, AE: 1, QA: 1,
  // Tier 2 — 70% of base.
  ES: 2, IT: 2, PT: 2, GR: 2, CZ: 2, PL: 2, HU: 2, HR: 2, SK: 2, SI: 2,
  EE: 2, LV: 2, LT: 2, MT: 2, CY: 2, TW: 2, HK: 2, SA: 2, KW: 2, BH: 2, OM: 2,
  // Tier 3 — 45% of base.
  MX: 3, BR: 3, AR: 3, CL: 3, CO: 3, PE: 3, TR: 3, RO: 3, BG: 3, RS: 3,
  ZA: 3, MY: 3, TH: 3, CN: 3, RU: 3, UA: 3, KZ: 3,
  // Tier 4 — 30% of base.
  IN: 4, PK: 4, BD: 4, LK: 4, NP: 4, ID: 4, PH: 4, VN: 4, EG: 4, NG: 4,
  KE: 4, GH: 4, MA: 4, DZ: 4, TN: 4, IQ: 4, MM: 4, KH: 4, ET: 4, TZ: 4,
};

/** Tier for a country code; unknown countries pay the standard price. */
export function regionalTierFor(countryCode: string): RegionalTier {
  const tier = COUNTRY_TIER[countryCode.toUpperCase()] ?? 1;
  return REGIONAL_TIERS[tier - 1];
}

/** Apply a regional multiplier to a USD minor amount, rounding once. */
export function applyRegionalTier(usdMinor: number, tier: RegionalTier): number {
  return Math.round((usdMinor * tier.multiplierBps) / 10000);
}

// ===== Currencies =====

/**
 * Static rate snapshot (minor units per 1 USD, scaled by 10000). These are
 * placeholders for display/quoting until a rates provider or per-currency
 * Stripe Prices replace them; `CURRENCY_RATES_ARE_SNAPSHOT` says so in code.
 */
export const CURRENCY_RATES_ARE_SNAPSHOT = true;

export const CURRENCIES: readonly Currency[] = [
  { code: 'USD', exponent: 2, symbol: '$', minorPerUsdScaled: 100 * 10000 },
  { code: 'EUR', exponent: 2, symbol: '€', minorPerUsdScaled: 92 * 10000 },
  { code: 'GBP', exponent: 2, symbol: '£', minorPerUsdScaled: 79 * 10000 },
  { code: 'CAD', exponent: 2, symbol: '$', minorPerUsdScaled: 136 * 10000 },
  { code: 'AUD', exponent: 2, symbol: '$', minorPerUsdScaled: 152 * 10000 },
  { code: 'JPY', exponent: 0, symbol: '¥', minorPerUsdScaled: 155 * 10000 },
  { code: 'BRL', exponent: 2, symbol: 'R$', minorPerUsdScaled: 510 * 10000 },
  { code: 'MXN', exponent: 2, symbol: '$', minorPerUsdScaled: 1710 * 10000 },
  { code: 'INR', exponent: 2, symbol: '₹', minorPerUsdScaled: 8350 * 10000 },
  { code: 'PLN', exponent: 2, symbol: 'zł', minorPerUsdScaled: 398 * 10000 },
  { code: 'ZAR', exponent: 2, symbol: 'R', minorPerUsdScaled: 1820 * 10000 },
  { code: 'NGN', exponent: 2, symbol: '₦', minorPerUsdScaled: 155000 * 10000 },
];

/** Default display currency per country; anything unlisted uses USD. */
export const COUNTRY_CURRENCY: Readonly<Record<string, string>> = {
  US: 'USD', CA: 'CAD', GB: 'GBP', AU: 'AUD', NZ: 'AUD', JP: 'JPY',
  DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', PT: 'EUR', NL: 'EUR',
  BE: 'EUR', IE: 'EUR', AT: 'EUR', FI: 'EUR', GR: 'EUR', HR: 'EUR',
  SK: 'EUR', SI: 'EUR', EE: 'EUR', LV: 'EUR', LT: 'EUR', MT: 'EUR', CY: 'EUR', LU: 'EUR',
  BR: 'BRL', MX: 'MXN', IN: 'INR', PL: 'PLN', ZA: 'ZAR', NG: 'NGN',
};

/** Look up a currency by code; throws on an unknown code. */
export function getCurrency(code: string): Currency {
  const currency = CURRENCIES.find((c) => c.code === code.toUpperCase());
  if (!currency) throw new Error(`Unknown currency: ${code}`);
  return currency;
}

/** Convert USD minor units into a currency's minor units, rounding once. */
export function convertFromUsdMinor(usdMinor: number, currency: Currency): number {
  // usdMinor / 100 = USD major; times minorPerUsdScaled / 10000.
  return Math.round((usdMinor * currency.minorPerUsdScaled) / (100 * 10000));
}

/**
 * Charm pricing for two-decimal currencies: nearest amount ending in .99.
 * Zero-exponent currencies (JPY) and amounts under one major unit are
 * returned unchanged. Ties round up, in the seller's favour, by one cent.
 */
export function charmPrice(minor: number, currency: Currency): number {
  if (currency.exponent !== 2 || minor < 100) return minor;
  const lower = Math.floor((minor - 99) / 100) * 100 + 99;
  const upper = lower + 100;
  return minor - lower >= upper - minor ? upper : lower;
}

/** Format integer minor units for display, e.g. 1299 USD -> "$12.99". */
export function formatMoney(minor: number, currencyCode: string): string {
  const currency = getCurrency(currencyCode);
  const sign = minor < 0 ? '-' : '';
  const abs = Math.abs(minor);
  if (currency.exponent === 0) return `${sign}${currency.symbol}${abs.toLocaleString('en-US')}`;
  const major = Math.floor(abs / 100);
  const cents = String(abs % 100).padStart(2, '0');
  return `${sign}${currency.symbol}${major.toLocaleString('en-US')}.${cents}`;
}

/**
 * Full display price pipeline for a plan in a country:
 * USD base -> regional tier -> currency conversion -> charm rounding.
 */
export function regionalPrice(
  plan: Plan,
  countryCode: string,
  currencyCode?: string,
): { amountMinor: number; currency: string; tier: RegionalTier } {
  const tier = regionalTierFor(countryCode);
  const currency = getCurrency(currencyCode ?? COUNTRY_CURRENCY[countryCode.toUpperCase()] ?? 'USD');
  if (plan.basePriceUsdMinor === 0) return { amountMinor: 0, currency: currency.code, tier };
  const regionalUsd = applyRegionalTier(plan.basePriceUsdMinor, tier);
  const converted = convertFromUsdMinor(regionalUsd, currency);
  return { amountMinor: charmPrice(converted, currency), currency: currency.code, tier };
}

// ===== Discounts =====

/** Why a discount did or did not apply. */
export interface DiscountEvaluation {
  applied: { discount: Discount; amountMinor: number }[];
  rejected: { code: string; reason: string }[];
  totalDiscountMinor: number;
}

/**
 * Evaluate discount codes against a subtotal.
 * Stack rules: at most one non-stackable discount applies (the one worth
 * most to the customer); stackable discounts then apply on top. Percent
 * discounts apply before fixed ones, each on the running remainder, and
 * the total never exceeds the subtotal.
 */
export function evaluateDiscounts(
  codes: readonly string[],
  catalog: readonly Discount[],
  planId: PlanId,
  subtotalMinor: number,
  now: number,
): DiscountEvaluation {
  const rejected: { code: string; reason: string }[] = [];
  const eligible: Discount[] = [];
  const seen = new Set<string>();

  for (const rawCode of codes) {
    const code = rawCode.trim().toUpperCase();
    if (seen.has(code)) { rejected.push({ code, reason: 'duplicate code' }); continue; }
    seen.add(code);
    const discount = catalog.find((d) => d.code.toUpperCase() === code);
    if (!discount) { rejected.push({ code, reason: 'unknown code' }); continue; }
    if (now < discount.validFrom) { rejected.push({ code, reason: 'not yet valid' }); continue; }
    if (now > discount.validUntil) { rejected.push({ code, reason: 'expired' }); continue; }
    if (discount.planIds.length > 0 && !discount.planIds.includes(planId)) {
      rejected.push({ code, reason: 'not valid for this plan' }); continue;
    }
    if (subtotalMinor < discount.minSubtotalMinor) {
      rejected.push({ code, reason: 'subtotal below minimum' }); continue;
    }
    if (discount.maxRedemptions !== null && discount.redemptions >= discount.maxRedemptions) {
      rejected.push({ code, reason: 'redemption limit reached' }); continue;
    }
    eligible.push(discount);
  }

  // Pick the single best non-stackable discount; reject the rest honestly.
  const worth = (d: Discount, base: number) =>
    d.kind === 'percent' ? Math.round((base * Math.min(100, d.value)) / 100) : Math.min(d.value, base);
  const nonStackable = eligible.filter((d) => !d.stackable)
    .sort((a, b) => worth(b, subtotalMinor) - worth(a, subtotalMinor));
  const chosen: Discount[] = [];
  if (nonStackable.length > 0) {
    chosen.push(nonStackable[0]);
    for (const loser of nonStackable.slice(1)) {
      rejected.push({ code: loser.code, reason: 'cannot combine with another non-stackable code' });
    }
  }
  chosen.push(...eligible.filter((d) => d.stackable));

  // Percent before fixed, larger percent first; each on the remainder.
  const ordered = [
    ...chosen.filter((d) => d.kind === 'percent').sort((a, b) => b.value - a.value),
    ...chosen.filter((d) => d.kind === 'fixed').sort((a, b) => b.value - a.value),
  ];
  const applied: { discount: Discount; amountMinor: number }[] = [];
  let remainder = subtotalMinor;
  for (const discount of ordered) {
    const amountMinor = Math.min(worth(discount, remainder), remainder);
    if (amountMinor <= 0) { rejected.push({ code: discount.code, reason: 'no value on this subtotal' }); continue; }
    applied.push({ discount, amountMinor });
    remainder -= amountMinor;
  }
  return { applied, rejected, totalDiscountMinor: subtotalMinor - remainder };
}

// ===== Trial logic =====

/** Whether this account may start a trial on this plan right now. */
export function trialEligibility(
  plan: Plan,
  subscription: Pick<Subscription, 'hasUsedTrial' | 'state'>,
): { eligible: boolean; reason: string } {
  if (!plan.trialable) return { eligible: false, reason: 'plan has no trial' };
  if (subscription.hasUsedTrial) return { eligible: false, reason: 'trial already used on this account' };
  if (subscription.state === 'active' || subscription.state === 'lifetime') {
    return { eligible: false, reason: 'already subscribed' };
  }
  return { eligible: true, reason: 'eligible' };
}

/** Trial end timestamp for a trial starting at `now`. */
export function trialEndFor(now: number, trialDays: number = TRIAL_DAYS): number {
  return now + trialDays * DAY_MS;
}

/** Whole days of trial remaining at `now`; 0 when not trialing. */
export function trialDaysRemaining(subscription: Subscription, now: number): number {
  if (subscription.state !== 'trialing' || subscription.trialEnd === null) return 0;
  return Math.max(0, Math.ceil((subscription.trialEnd - now) / DAY_MS));
}

// ===== Tax estimate (Stripe Tax is the authority at checkout) =====

/**
 * Small estimate table. `inclusive` regions (EU/UK VAT) display prices with
 * tax already inside, so the tax portion is extracted, not added. The US
 * rate is 0 here because sales tax varies by state; Stripe Tax computes
 * the real figure at checkout and the quote is labelled an estimate.
 */
export const TAX_RATES: Readonly<Record<string, { rateBps: number; inclusive: boolean; label: string }>> = {
  US: { rateBps: 0, inclusive: false, label: 'US sales tax calculated at checkout' },
  CA: { rateBps: 500, inclusive: false, label: 'GST estimate' },
  GB: { rateBps: 2000, inclusive: true, label: 'VAT included (estimate)' },
  DE: { rateBps: 1900, inclusive: true, label: 'VAT included (estimate)' },
  FR: { rateBps: 2000, inclusive: true, label: 'VAT included (estimate)' },
  ES: { rateBps: 2100, inclusive: true, label: 'VAT included (estimate)' },
  IT: { rateBps: 2200, inclusive: true, label: 'VAT included (estimate)' },
  NL: { rateBps: 2100, inclusive: true, label: 'VAT included (estimate)' },
  PL: { rateBps: 2300, inclusive: true, label: 'VAT included (estimate)' },
  JP: { rateBps: 1000, inclusive: true, label: 'Consumption tax included (estimate)' },
  AU: { rateBps: 1000, inclusive: true, label: 'GST included (estimate)' },
  IN: { rateBps: 1800, inclusive: false, label: 'GST estimate' },
  BR: { rateBps: 0, inclusive: false, label: 'Tax calculated at checkout' },
};

/** Tax estimate for a taxable amount in a country. */
export function estimateTax(
  taxableMinor: number,
  countryCode: string,
): { taxMinor: number; rateBps: number; inclusive: boolean; label: string } {
  const entry = TAX_RATES[countryCode.toUpperCase()]
    ?? { rateBps: 0, inclusive: false, label: 'Tax calculated at checkout' };
  const taxMinor = entry.inclusive
    ? Math.round((taxableMinor * entry.rateBps) / (10000 + entry.rateBps))
    : Math.round((taxableMinor * entry.rateBps) / 10000);
  return { taxMinor, rateBps: entry.rateBps, inclusive: entry.inclusive, label: entry.label };
}

// ===== Subscription state machine =====

/**
 * Allowed transitions. Guards beyond the table live in `transition`:
 * - `reactivate` only while a canceled subscription is still in period.
 * - `lifetime` is terminal except `refund`.
 * - `expired`/`none` can only re-enter via a fresh checkout or trial.
 */
export const TRANSITIONS: Readonly<Record<SubscriptionState, Partial<Record<SubscriptionEvent, SubscriptionState>>>> = {
  none: { start_trial: 'trialing', checkout_completed: 'active', purchase_lifetime: 'lifetime' },
  trialing: {
    trial_ended_paid: 'active', trial_ended_unpaid: 'expired',
    payment_failed: 'past_due', cancel: 'canceled', purchase_lifetime: 'lifetime',
  },
  active: {
    payment_failed: 'past_due', cancel: 'canceled',
    purchase_lifetime: 'lifetime', refund: 'expired',
  },
  past_due: {
    payment_succeeded: 'active', grace_expired: 'expired',
    cancel: 'canceled', purchase_lifetime: 'lifetime',
  },
  canceled: { reactivate: 'active', period_ended: 'expired', purchase_lifetime: 'lifetime' },
  expired: { start_trial: 'trialing', checkout_completed: 'active', purchase_lifetime: 'lifetime' },
  lifetime: { refund: 'expired' },
};

/** Attempt a transition; returns the new state or an honest refusal. */
export function transition(
  subscription: Subscription,
  event: SubscriptionEvent,
  now: number,
): { ok: boolean; state: SubscriptionState; reason: string } {
  const next = TRANSITIONS[subscription.state][event];
  if (!next) {
    return { ok: false, state: subscription.state, reason: `${event} is not allowed from ${subscription.state}` };
  }
  if (event === 'start_trial' && subscription.hasUsedTrial) {
    return { ok: false, state: subscription.state, reason: 'trial already used on this account' };
  }
  if (event === 'reactivate' && (subscription.periodEnd === null || now >= subscription.periodEnd)) {
    return { ok: false, state: subscription.state, reason: 'period already ended; start a new subscription' };
  }
  return { ok: true, state: next, reason: 'ok' };
}

/** Whether entitlements are live at `now` for this subscription. */
export function entitlementsLive(subscription: Subscription, now: number): boolean {
  switch (subscription.state) {
    case 'lifetime':
    case 'active':
      return true;
    case 'trialing':
      return subscription.trialEnd === null || now < subscription.trialEnd;
    case 'past_due':
      // Grace window after the period end while payment retries run.
      return subscription.periodEnd === null
        || now < subscription.periodEnd + PAST_DUE_GRACE_DAYS * DAY_MS;
    case 'canceled':
      // Cancel means "do not renew"; access runs to the period end.
      return subscription.periodEnd !== null && now < subscription.periodEnd;
    default:
      return false;
  }
}

/** The plan whose entitlements apply right now (Free when not live). */
export function effectivePlan(subscription: Subscription, now: number): Plan {
  return entitlementsLive(subscription, now) ? getPlan(subscription.planId) : getPlan('free');
}

/** Entitlement check: does this subscription unlock `feature` at `now`? */
export function hasFeature(subscription: Subscription, feature: FeatureKey, now: number): boolean {
  return effectivePlan(subscription, now).features.includes(feature);
}

// ===== Usage quotas =====

/** UTC day key for quota windows, `YYYY-MM-DD`. */
export function dayKeyFor(now: number): string {
  return new Date(now).toISOString().slice(0, 10);
}

/** Fresh usage counters for the day containing `now`. */
export function freshUsage(now: number): Usage {
  return { dayKey: dayKeyFor(now), lessonsToday: 0, speakingScoringToday: 0 };
}

/** Reset counters when the UTC day has rolled over. */
export function resetUsageIfNewDay(usage: Usage, now: number): Usage {
  return usage.dayKey === dayKeyFor(now) ? usage : freshUsage(now);
}

/** Quota check result for one countable resource. */
export interface QuotaCheck {
  allowed: boolean;
  limit: number;
  used: number;
  /** Remaining allowance; `UNLIMITED` when the plan has no cap. */
  remaining: number;
}

/** Check a daily quota (`lessons` or `speakingScoring`) against usage. */
export function checkQuota(
  plan: Plan,
  usage: Usage,
  resource: 'lessons' | 'speakingScoring',
  now: number,
): QuotaCheck {
  const current = resetUsageIfNewDay(usage, now);
  const limit = resource === 'lessons' ? plan.quotas.lessonsPerDay : plan.quotas.speakingScoringPerDay;
  const used = resource === 'lessons' ? current.lessonsToday : current.speakingScoringToday;
  if (limit === UNLIMITED) return { allowed: true, limit, used, remaining: UNLIMITED };
  return { allowed: used < limit, limit, used, remaining: Math.max(0, limit - used) };
}

/** Record one unit of usage, rolling the day over first if needed. */
export function recordUsage(
  usage: Usage,
  resource: 'lessons' | 'speakingScoring',
  now: number,
): Usage {
  const current = resetUsageIfNewDay(usage, now);
  return resource === 'lessons'
    ? { ...current, lessonsToday: current.lessonsToday + 1 }
    : { ...current, speakingScoringToday: current.speakingScoringToday + 1 };
}

// ===== Proration =====

/** Result of a mid-cycle plan change. Amounts are integer minor units. */
export interface Proration {
  kind: 'upgrade' | 'downgrade' | 'interval-change' | 'same';
  /** Unused value of the old plan credited back (positive amount). */
  creditMinor: number;
  /** Value of the new plan charged for the remainder (or full new period). */
  chargeMinor: number;
  /** charge - credit; negative means the customer holds a balance. */
  netMinor: number;
  /** Fraction of the current period remaining, 0..1. */
  remainingFraction: number;
  /** When the new plan takes effect. */
  effectiveAt: number;
  lineItems: QuoteLineItem[];
  note: string;
}

/**
 * Prorate a plan change inside a paid period.
 *
 * Same interval (e.g. Pro Monthly -> Family Monthly): credit the unused
 * fraction of the old price, charge the same fraction of the new price,
 * keep the period end. Interval change (monthly -> yearly or reverse):
 * credit the unused fraction and charge the full new price, starting a
 * fresh period now — matching how Stripe handles interval changes.
 * Downgrades default to taking effect at period end with no money moving
 * (`immediate: false`); pass `immediate: true` to credit the difference
 * to the account balance instead of refunding.
 */
export function proratePlanChange(input: {
  currentPlan: Plan;
  currentPriceMinor: number;
  newPlan: Plan;
  newPriceMinor: number;
  periodStart: number;
  periodEnd: number;
  now: number;
  immediate?: boolean;
}): Proration {
  const { currentPlan, newPlan, periodStart, periodEnd } = input;
  const now = Math.min(Math.max(input.now, periodStart), periodEnd);
  const periodLength = Math.max(1, periodEnd - periodStart);
  const remainingFraction = (periodEnd - now) / periodLength;

  if (currentPlan.id === newPlan.id) {
    return {
      kind: 'same', creditMinor: 0, chargeMinor: 0, netMinor: 0,
      remainingFraction, effectiveAt: now, lineItems: [],
      note: 'Already on this plan; nothing to prorate.',
    };
  }

  const creditMinor = Math.round(input.currentPriceMinor * remainingFraction);
  const intervalChange = currentPlan.interval !== newPlan.interval;
  const isDowngrade = !intervalChange && input.newPriceMinor < input.currentPriceMinor;

  if (isDowngrade && !input.immediate) {
    return {
      kind: 'downgrade', creditMinor: 0, chargeMinor: 0, netMinor: 0,
      remainingFraction, effectiveAt: periodEnd, lineItems: [],
      note: 'Downgrade scheduled for the end of the current period; no refund for the current period.',
    };
  }

  const chargeMinor = intervalChange
    ? input.newPriceMinor
    : Math.round(input.newPriceMinor * remainingFraction);
  const netMinor = chargeMinor - creditMinor;
  const lineItems: QuoteLineItem[] = [
    { kind: 'credit', label: `Unused ${currentPlan.name} time credited`, amountMinor: -creditMinor },
    {
      kind: 'proration',
      label: intervalChange ? `${newPlan.name} (new period)` : `${newPlan.name} for the rest of this period`,
      amountMinor: chargeMinor,
    },
  ];
  return {
    kind: intervalChange ? 'interval-change' : isDowngrade ? 'downgrade' : 'upgrade',
    creditMinor,
    chargeMinor,
    netMinor,
    remainingFraction,
    effectiveAt: now,
    lineItems,
    note: netMinor < 0
      ? 'Net credit stays on the account balance and applies to the next invoice; it is not refunded to the card.'
      : 'Net amount is charged now; the renewal date is unchanged for same-interval changes.',
  };
}

// ===== Quote =====

/**
 * Build a full quote: regional price, discounts, tax estimate, trial.
 * The server recomputes this before checkout; the client quote is display.
 */
export function quote(input: {
  planId: PlanId;
  countryCode: string;
  currencyCode?: string;
  seats?: number;
  discountCodes?: readonly string[];
  discountCatalog?: readonly Discount[];
  startTrial?: boolean;
  subscription?: Pick<Subscription, 'hasUsedTrial' | 'state'>;
  now?: number;
}): Quote {
  const now = input.now ?? Date.now();
  const plan = getPlan(input.planId);
  const notes: string[] = [];
  const seats = input.seats ?? plan.includedSeats;
  if (seats < 1 || seats > plan.includedSeats) {
    throw new Error(`${plan.name} covers 1..${plan.includedSeats} seat(s); got ${seats}`);
  }

  const priced = regionalPrice(plan, input.countryCode, input.currencyCode);
  const subtotalMinor = priced.amountMinor;
  const lineItems: QuoteLineItem[] = [{
    kind: 'plan',
    label: plan.interval === 'free'
      ? `${plan.name} (free)`
      : `${plan.name}${plan.includedSeats > 1 ? `, up to ${plan.includedSeats} seats` : ''}`,
    amountMinor: subtotalMinor,
  }];
  if (priced.tier.tier > 1) notes.push(`Regional pricing tier ${priced.tier.tier} (${priced.tier.label}) applied.`);
  if (priced.currency !== 'USD') notes.push('Converted from USD at a snapshot rate; final charge currency is set at checkout.');

  const discounts = evaluateDiscounts(
    input.discountCodes ?? [], input.discountCatalog ?? [], plan.id, subtotalMinor, now,
  );
  for (const applied of discounts.applied) {
    lineItems.push({
      kind: 'discount',
      label: `Discount ${applied.discount.code}`,
      amountMinor: -applied.amountMinor,
    });
  }

  const taxableMinor = subtotalMinor - discounts.totalDiscountMinor;
  const tax = estimateTax(taxableMinor, input.countryCode);
  if (tax.taxMinor > 0 && !tax.inclusive) {
    lineItems.push({ kind: 'tax', label: tax.label, amountMinor: tax.taxMinor });
  } else if (tax.taxMinor > 0 && tax.inclusive) {
    notes.push(`${tax.label}: ${formatMoney(tax.taxMinor, priced.currency)} of the total is tax.`);
  }
  notes.push('Tax shown is an estimate. Stripe Tax calculates the final tax at checkout.');

  const totalMinor = tax.inclusive ? taxableMinor : taxableMinor + tax.taxMinor;

  let trialDays = 0;
  if (input.startTrial) {
    const eligibility = trialEligibility(
      plan, input.subscription ?? { hasUsedTrial: false, state: 'none' },
    );
    if (eligibility.eligible) {
      trialDays = TRIAL_DAYS;
      notes.push(`${TRIAL_DAYS}-day free trial: nothing due today, first charge when the trial ends unless canceled.`);
    } else {
      notes.push(`Trial not applied: ${eligibility.reason}.`);
    }
  }

  return {
    planId: plan.id,
    countryCode: input.countryCode.toUpperCase(),
    regionalTier: priced.tier.tier,
    currency: priced.currency,
    lineItems,
    subtotalMinor,
    discountMinor: discounts.totalDiscountMinor,
    taxMinor: tax.taxMinor,
    taxIsEstimate: true,
    taxInclusive: tax.inclusive,
    totalMinor,
    dueTodayMinor: trialDays > 0 ? 0 : totalMinor,
    trialDays,
    appliedDiscounts: discounts.applied.map((a) => a.discount.code),
    rejectedDiscounts: discounts.rejected,
    notes,
  };
}
