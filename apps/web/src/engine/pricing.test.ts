import { describe, expect, it } from 'vitest';
import {
  DAY_MS, TRIAL_DAYS, UNLIMITED, applyRegionalTier, charmPrice, checkQuota,
  convertFromUsdMinor, effectiveMonthlyUsdMinor, estimateTax, evaluateDiscounts,
  formatMoney, freshUsage, getCurrency, getPlan, hasFeature, proratePlanChange,
  quote, recordUsage, regionalPrice, regionalTierFor, resetUsageIfNewDay,
  transition, trialDaysRemaining, trialEligibility, yearlySavingBps,
  type Discount, type Subscription,
} from './pricing';

const NOW = Date.UTC(2027, 0, 15, 12, 0, 0);

function sub(partial: Partial<Subscription>): Subscription {
  return {
    userId: 'u1', planId: 'pro-monthly', state: 'active',
    periodStart: NOW - 10 * DAY_MS, periodEnd: NOW + 20 * DAY_MS,
    trialEnd: null, hasUsedTrial: false, seats: 1, ...partial,
  };
}

function discount(partial: Partial<Discount>): Discount {
  return {
    code: 'CODE', kind: 'percent', value: 10,
    validFrom: NOW - DAY_MS, validUntil: NOW + 30 * DAY_MS,
    planIds: [], stackable: false, minSubtotalMinor: 0,
    maxRedemptions: null, redemptions: 0, ...partial,
  };
}

describe('plan catalog', () => {
  it('prices the six plans in USD minor units', () => {
    expect(getPlan('free').basePriceUsdMinor).toBe(0);
    expect(getPlan('pro-monthly').basePriceUsdMinor).toBe(1299);
    expect(getPlan('pro-yearly').basePriceUsdMinor).toBe(7999);
    expect(getPlan('lifetime').basePriceUsdMinor).toBe(19999);
    expect(getPlan('family-monthly').basePriceUsdMinor).toBe(1999);
    expect(getPlan('family-yearly').basePriceUsdMinor).toBe(11999);
    expect(getPlan('family-yearly').includedSeats).toBe(6);
  });

  it('yearly is about six monthly payments, saving roughly 49%', () => {
    const saving = yearlySavingBps(getPlan('pro-monthly'), getPlan('pro-yearly'));
    expect(saving).toBe(4868); // (15588-7999)/15588
    expect(effectiveMonthlyUsdMinor(getPlan('pro-yearly'))).toBe(667);
    expect(effectiveMonthlyUsdMinor(getPlan('family-yearly'))).toBe(1000);
    expect(effectiveMonthlyUsdMinor(getPlan('lifetime'))).toBe(0);
  });

  it('free is genuinely limited, paid plans unlock everything', () => {
    const free = getPlan('free');
    expect(free.quotas).toEqual({
      lessonsPerDay: 5, speakingScoringPerDay: 3, offlinePacks: 0, languages: 1,
    });
    expect(free.features).not.toContain('offline-packs');
    for (const id of ['pro-monthly', 'pro-yearly', 'lifetime', 'family-monthly', 'family-yearly'] as const) {
      expect(getPlan(id).quotas.lessonsPerDay).toBe(UNLIMITED);
      expect(getPlan(id).features).toContain('all-languages');
      expect(getPlan(id).quotas.languages).toBe(8);
    }
    expect(getPlan('lifetime').features).toContain('priority-support');
    expect(getPlan('family-monthly').features).toContain('family-seats');
  });
});

describe('regional tiers and currency conversion', () => {
  it('maps countries to tiers and defaults unknown countries to full price', () => {
    expect(regionalTierFor('US').tier).toBe(1);
    expect(regionalTierFor('es').tier).toBe(2);
    expect(regionalTierFor('BR').tier).toBe(3);
    expect(regionalTierFor('IN').tier).toBe(4);
    expect(regionalTierFor('XX').multiplierBps).toBe(10000);
  });

  it('applies tier multipliers with a single rounding', () => {
    expect(applyRegionalTier(1299, regionalTierFor('US'))).toBe(1299);
    expect(applyRegionalTier(1299, regionalTierFor('ES'))).toBe(909); // 1299*.7=909.3
    expect(applyRegionalTier(1299, regionalTierFor('IN'))).toBe(390); // 1299*.3=389.7
  });

  it('converts USD minor units per currency exponent', () => {
    expect(convertFromUsdMinor(1299, getCurrency('EUR'))).toBe(1195);
    expect(convertFromUsdMinor(1299, getCurrency('GBP'))).toBe(1026);
    expect(convertFromUsdMinor(1299, getCurrency('JPY'))).toBe(2013); // zero-decimal
    expect(convertFromUsdMinor(100, getCurrency('INR'))).toBe(8350); // $1 = ₹83.50 snapshot
  });

  it('charm-prices two-decimal currencies to the nearest .99', () => {
    expect(charmPrice(1299, getCurrency('USD'))).toBe(1299);
    expect(charmPrice(1195, getCurrency('EUR'))).toBe(1199);
    expect(charmPrice(1026, getCurrency('GBP'))).toBe(999);
    expect(charmPrice(2013, getCurrency('JPY'))).toBe(2013); // untouched
    expect(charmPrice(0, getCurrency('USD'))).toBe(0);
    expect(charmPrice(50, getCurrency('USD'))).toBe(50);
  });

  it('runs the full regional price pipeline', () => {
    expect(regionalPrice(getPlan('pro-monthly'), 'US')).toEqual(
      { amountMinor: 1299, currency: 'USD', tier: expect.objectContaining({ tier: 1 }) });
    expect(regionalPrice(getPlan('pro-monthly'), 'DE').amountMinor).toBe(1199);
    expect(regionalPrice(getPlan('pro-monthly'), 'GB').amountMinor).toBe(999);
    // India: tier 4 -> 390 USD minor -> ₹325.65 -> charm ₹325.99
    const india = regionalPrice(getPlan('pro-monthly'), 'IN');
    expect(india).toMatchObject({ amountMinor: 32599, currency: 'INR' });
    expect(regionalPrice(getPlan('free'), 'IN').amountMinor).toBe(0);
  });

  it('formats money with symbol, decimals and sign', () => {
    expect(formatMoney(1299, 'USD')).toBe('$12.99');
    expect(formatMoney(-650, 'USD')).toBe('-$6.50');
    expect(formatMoney(2013, 'JPY')).toBe('¥2,013');
    expect(formatMoney(32599, 'INR')).toBe('₹325.99');
  });
});

describe('discounts', () => {
  it('applies a percent discount with integer rounding', () => {
    const result = evaluateDiscounts(['SAVE20'], [discount({ code: 'SAVE20', value: 20 })],
      'pro-yearly', 7999, NOW);
    expect(result.totalDiscountMinor).toBe(1600); // round(7999*.2)
    expect(result.applied).toHaveLength(1);
  });

  it('stacks stackable codes after the best non-stackable, percent before fixed', () => {
    const catalog = [
      discount({ code: 'TEN', value: 10 }),
      discount({ code: 'TWENTYFIVE', value: 25 }),
      discount({ code: 'FIVEOFF', kind: 'fixed', value: 500, stackable: true }),
    ];
    const result = evaluateDiscounts(['TEN', 'TWENTYFIVE', 'FIVEOFF'], catalog, 'pro-monthly', 1299, NOW);
    // 25% of 1299 = 325, then fixed 500 on the remainder.
    expect(result.totalDiscountMinor).toBe(825);
    expect(result.applied.map((a) => a.discount.code)).toEqual(['TWENTYFIVE', 'FIVEOFF']);
    expect(result.rejected).toContainEqual(
      { code: 'TEN', reason: 'cannot combine with another non-stackable code' });
  });

  it('rejects unknown, expired, wrong-plan, capped, duplicate and below-minimum codes', () => {
    const catalog = [
      discount({ code: 'OLD', validUntil: NOW - 1 }),
      discount({ code: 'YEARLY', planIds: ['pro-yearly'] }),
      discount({ code: 'GONE', maxRedemptions: 10, redemptions: 10 }),
      discount({ code: 'BIGSPENDER', minSubtotalMinor: 5000 }),
      discount({ code: 'OK', value: 10 }),
    ];
    const result = evaluateDiscounts(
      ['NOPE', 'OLD', 'YEARLY', 'GONE', 'BIGSPENDER', 'OK', 'ok'], catalog, 'pro-monthly', 1299, NOW);
    const reasons = Object.fromEntries(result.rejected.map((r) => [r.code, r.reason]));
    expect(reasons).toEqual({
      NOPE: 'unknown code', OLD: 'expired', YEARLY: 'not valid for this plan',
      GONE: 'redemption limit reached', BIGSPENDER: 'subtotal below minimum',
      OK: 'duplicate code',
    });
    expect(result.totalDiscountMinor).toBe(130); // round(1299*.1)
  });

  it('never discounts below zero', () => {
    const catalog = [
      discount({ code: 'ALL', value: 100 }),
      discount({ code: 'EXTRA', kind: 'fixed', value: 9999, stackable: true }),
    ];
    const result = evaluateDiscounts(['ALL', 'EXTRA'], catalog, 'pro-monthly', 1299, NOW);
    expect(result.totalDiscountMinor).toBe(1299);
    expect(result.rejected).toContainEqual({ code: 'EXTRA', reason: 'no value on this subtotal' });
  });
});

describe('trial logic', () => {
  it('allows one trial per account on trialable plans only', () => {
    expect(trialEligibility(getPlan('pro-monthly'), sub({ state: 'none' })).eligible).toBe(true);
    expect(trialEligibility(getPlan('lifetime'), sub({ state: 'none' })).eligible).toBe(false);
    expect(trialEligibility(getPlan('free'), sub({ state: 'none' })).eligible).toBe(false);
    expect(trialEligibility(getPlan('pro-yearly'), sub({ hasUsedTrial: true })).reason)
      .toBe('trial already used on this account');
    expect(trialEligibility(getPlan('pro-yearly'), sub({ state: 'active' })).eligible).toBe(false);
  });

  it('counts trial days remaining', () => {
    const trialing = sub({ state: 'trialing', trialEnd: NOW + TRIAL_DAYS * DAY_MS });
    expect(trialDaysRemaining(trialing, NOW)).toBe(TRIAL_DAYS);
    expect(trialDaysRemaining(trialing, NOW + 13.5 * DAY_MS)).toBe(1);
    expect(trialDaysRemaining(trialing, NOW + 20 * DAY_MS)).toBe(0);
    expect(trialDaysRemaining(sub({}), NOW)).toBe(0);
  });
});

describe('tax estimate', () => {
  it('extracts inclusive VAT and adds exclusive tax', () => {
    expect(estimateTax(1199, 'DE')).toMatchObject({ taxMinor: 191, inclusive: true });
    expect(estimateTax(999, 'GB')).toMatchObject({ taxMinor: 167, inclusive: true });
    expect(estimateTax(1799, 'CA')).toMatchObject({ taxMinor: 90, inclusive: false });
    expect(estimateTax(1299, 'US')).toMatchObject({ taxMinor: 0, inclusive: false });
    expect(estimateTax(1299, 'XX').taxMinor).toBe(0);
  });
});

describe('subscription state machine', () => {
  it('walks the happy path: trial -> active -> canceled -> expired', () => {
    const fresh = sub({ state: 'none', planId: 'free', periodStart: null, periodEnd: null });
    expect(transition(fresh, 'start_trial', NOW)).toMatchObject({ ok: true, state: 'trialing' });
    expect(transition(sub({ state: 'trialing' }), 'trial_ended_paid', NOW).state).toBe('active');
    expect(transition(sub({}), 'cancel', NOW).state).toBe('canceled');
    expect(transition(sub({ state: 'canceled' }), 'period_ended', NOW).state).toBe('expired');
  });

  it('handles payment failure, grace expiry and recovery', () => {
    expect(transition(sub({}), 'payment_failed', NOW).state).toBe('past_due');
    expect(transition(sub({ state: 'past_due' }), 'payment_succeeded', NOW).state).toBe('active');
    expect(transition(sub({ state: 'past_due' }), 'grace_expired', NOW).state).toBe('expired');
    expect(transition(sub({ state: 'trialing' }), 'trial_ended_unpaid', NOW).state).toBe('expired');
  });

  it('lifetime is terminal except refund; illegal moves are refused with reasons', () => {
    const lifetime = sub({ state: 'lifetime', planId: 'lifetime', periodEnd: null });
    expect(transition(lifetime, 'cancel', NOW).ok).toBe(false);
    expect(transition(lifetime, 'refund', NOW).state).toBe('expired');
    expect(transition(sub({ state: 'none' }), 'payment_succeeded', NOW))
      .toMatchObject({ ok: false, reason: 'payment_succeeded is not allowed from none' });
    expect(transition(sub({}), 'purchase_lifetime', NOW).state).toBe('lifetime');
  });

  it('guards trial reuse and late reactivation', () => {
    const used = sub({ state: 'expired', hasUsedTrial: true });
    expect(transition(used, 'start_trial', NOW).ok).toBe(false);
    const canceled = sub({ state: 'canceled', periodEnd: NOW + DAY_MS });
    expect(transition(canceled, 'reactivate', NOW).state).toBe('active');
    expect(transition(canceled, 'reactivate', NOW + 2 * DAY_MS).ok).toBe(false);
  });
});

describe('entitlements and quotas', () => {
  it('grants features only while entitlements are live', () => {
    expect(hasFeature(sub({}), 'offline-packs', NOW)).toBe(true);
    expect(hasFeature(sub({ state: 'canceled' }), 'offline-packs', NOW)).toBe(true); // to period end
    expect(hasFeature(sub({ state: 'canceled' }), 'offline-packs', NOW + 21 * DAY_MS)).toBe(false);
    expect(hasFeature(sub({ state: 'expired' }), 'offline-packs', NOW)).toBe(false);
    expect(hasFeature(sub({ state: 'expired' }), 'core-lessons', NOW)).toBe(true); // free fallback
    expect(hasFeature(sub({ state: 'lifetime', planId: 'lifetime', periodEnd: null }),
      'priority-support', NOW + 3650 * DAY_MS)).toBe(true);
  });

  it('keeps past_due entitlements through the grace window only', () => {
    const pastDue = sub({ state: 'past_due', periodEnd: NOW });
    expect(hasFeature(pastDue, 'all-languages', NOW + 6 * DAY_MS)).toBe(true);
    expect(hasFeature(pastDue, 'all-languages', NOW + 8 * DAY_MS)).toBe(false);
  });

  it('enforces daily quotas and resets on UTC day rollover', () => {
    const free = getPlan('free');
    let usage = freshUsage(NOW);
    for (let i = 0; i < 5; i += 1) usage = recordUsage(usage, 'lessons', NOW);
    expect(checkQuota(free, usage, 'lessons', NOW))
      .toEqual({ allowed: false, limit: 5, used: 5, remaining: 0 });
    expect(checkQuota(free, usage, 'speakingScoring', NOW).remaining).toBe(3);
    const tomorrow = NOW + DAY_MS;
    expect(resetUsageIfNewDay(usage, tomorrow).lessonsToday).toBe(0);
    expect(checkQuota(free, usage, 'lessons', tomorrow).allowed).toBe(true);
  });

  it('unlimited quotas never block', () => {
    let usage = freshUsage(NOW);
    for (let i = 0; i < 500; i += 1) usage = recordUsage(usage, 'lessons', NOW);
    expect(checkQuota(getPlan('pro-monthly'), usage, 'lessons', NOW))
      .toMatchObject({ allowed: true, remaining: UNLIMITED });
  });
});

describe('proration', () => {
  const periodStart = NOW;
  const periodEnd = NOW + 30 * DAY_MS;
  const halfway = NOW + 15 * DAY_MS;

  it('upgrades mid-cycle: credit unused old, charge remainder of new', () => {
    const result = proratePlanChange({
      currentPlan: getPlan('pro-monthly'), currentPriceMinor: 1299,
      newPlan: getPlan('family-monthly'), newPriceMinor: 1999,
      periodStart, periodEnd, now: halfway,
    });
    expect(result.kind).toBe('upgrade');
    expect(result.creditMinor).toBe(650); // round(1299/2)
    expect(result.chargeMinor).toBe(1000); // round(1999/2)
    expect(result.netMinor).toBe(350);
    expect(result.effectiveAt).toBe(halfway);
    expect(result.lineItems.map((l) => l.amountMinor)).toEqual([-650, 1000]);
  });

  it('downgrades take effect at period end by default, no money moves', () => {
    const result = proratePlanChange({
      currentPlan: getPlan('family-monthly'), currentPriceMinor: 1999,
      newPlan: getPlan('pro-monthly'), newPriceMinor: 1299,
      periodStart, periodEnd, now: halfway,
    });
    expect(result).toMatchObject({ kind: 'downgrade', netMinor: 0, effectiveAt: periodEnd });
  });

  it('immediate downgrade leaves an account-balance credit, not a refund', () => {
    const result = proratePlanChange({
      currentPlan: getPlan('family-monthly'), currentPriceMinor: 1999,
      newPlan: getPlan('pro-monthly'), newPriceMinor: 1299,
      periodStart, periodEnd, now: halfway, immediate: true,
    });
    expect(result.netMinor).toBe(-350);
    expect(result.note).toContain('account balance');
  });

  it('interval change credits unused time and charges the full new period', () => {
    const result = proratePlanChange({
      currentPlan: getPlan('pro-monthly'), currentPriceMinor: 1299,
      newPlan: getPlan('pro-yearly'), newPriceMinor: 7999,
      periodStart, periodEnd, now: halfway,
    });
    expect(result).toMatchObject({ kind: 'interval-change', creditMinor: 650, chargeMinor: 7999, netMinor: 7349 });
  });

  it('clamps to period bounds and no-ops on the same plan', () => {
    const atStart = proratePlanChange({
      currentPlan: getPlan('pro-monthly'), currentPriceMinor: 1299,
      newPlan: getPlan('family-monthly'), newPriceMinor: 1999,
      periodStart, periodEnd, now: periodStart - DAY_MS,
    });
    expect(atStart.creditMinor).toBe(1299);
    expect(atStart.chargeMinor).toBe(1999);
    const atEnd = proratePlanChange({
      currentPlan: getPlan('pro-monthly'), currentPriceMinor: 1299,
      newPlan: getPlan('family-monthly'), newPriceMinor: 1999,
      periodStart, periodEnd, now: periodEnd + DAY_MS,
    });
    expect(atEnd.netMinor).toBe(0);
    const same = proratePlanChange({
      currentPlan: getPlan('pro-monthly'), currentPriceMinor: 1299,
      newPlan: getPlan('pro-monthly'), newPriceMinor: 1299,
      periodStart, periodEnd, now: halfway,
    });
    expect(same.kind).toBe('same');
  });
});

describe('quote', () => {
  it('quotes Pro Monthly in the US with no tax estimate added', () => {
    const q = quote({ planId: 'pro-monthly', countryCode: 'US', now: NOW });
    expect(q).toMatchObject({
      currency: 'USD', regionalTier: 1, subtotalMinor: 1299,
      discountMinor: 0, taxMinor: 0, totalMinor: 1299, dueTodayMinor: 1299,
      taxIsEstimate: true, trialDays: 0,
    });
    expect(q.notes.join(' ')).toContain('Stripe Tax');
  });

  it('quotes VAT-inclusive Germany without adding tax on top', () => {
    const q = quote({ planId: 'pro-monthly', countryCode: 'DE', now: NOW });
    expect(q).toMatchObject({ currency: 'EUR', subtotalMinor: 1199, taxMinor: 191, taxInclusive: true, totalMinor: 1199 });
  });

  it('adds exclusive GST estimate for Canada', () => {
    const q = quote({ planId: 'pro-monthly', countryCode: 'CA', now: NOW });
    expect(q).toMatchObject({ currency: 'CAD', subtotalMinor: 1799, taxMinor: 90, totalMinor: 1889 });
    expect(q.lineItems.at(-1)).toMatchObject({ kind: 'tax', amountMinor: 90 });
  });

  it('applies discounts and a trial: nothing due today', () => {
    const q = quote({
      planId: 'pro-yearly', countryCode: 'US', now: NOW, startTrial: true,
      discountCodes: ['SAVE20'],
      discountCatalog: [discount({ code: 'SAVE20', value: 20 })],
      subscription: { hasUsedTrial: false, state: 'none' },
    });
    expect(q.subtotalMinor).toBe(7999);
    expect(q.discountMinor).toBe(1600);
    expect(q.totalMinor).toBe(6399);
    expect(q.dueTodayMinor).toBe(0);
    expect(q.trialDays).toBe(TRIAL_DAYS);
    expect(q.appliedDiscounts).toEqual(['SAVE20']);
  });

  it('refuses a second trial in the quote, honestly', () => {
    const q = quote({
      planId: 'pro-monthly', countryCode: 'US', now: NOW, startTrial: true,
      subscription: { hasUsedTrial: true, state: 'expired' },
    });
    expect(q.trialDays).toBe(0);
    expect(q.dueTodayMinor).toBe(1299);
    expect(q.notes.join(' ')).toContain('trial already used');
  });

  it('quotes regional tier pricing and validates family seats', () => {
    const q = quote({ planId: 'pro-monthly', countryCode: 'IN', now: NOW });
    // Subtotal ₹325.99 plus 18% GST estimate (5868 paise) added on top.
    expect(q).toMatchObject({ regionalTier: 4, currency: 'INR', subtotalMinor: 32599, taxMinor: 5868, totalMinor: 38467 });
    expect(() => quote({ planId: 'family-monthly', countryCode: 'US', seats: 7, now: NOW }))
      .toThrow(/covers 1\.\.6/);
    expect(quote({ planId: 'family-yearly', countryCode: 'US', seats: 6, now: NOW }).totalMinor).toBe(11999);
    expect(quote({ planId: 'free', countryCode: 'US', now: NOW }).totalMinor).toBe(0);
    expect(quote({ planId: 'lifetime', countryCode: 'US', now: NOW }).totalMinor).toBe(19999);
  });

  it('line items always sum to the total (exclusive-tax case)', () => {
    const q = quote({
      planId: 'family-monthly', countryCode: 'CA', now: NOW,
      discountCodes: ['TEN'], discountCatalog: [discount({ code: 'TEN', value: 10 })],
    });
    const sum = q.lineItems.reduce((acc, item) => acc + item.amountMinor, 0);
    expect(sum).toBe(q.totalMinor);
  });
});
