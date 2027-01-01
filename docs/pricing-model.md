# Verbalyx Pricing Model

Proprietary, All Rights Reserved, Czerny Systems. Canonical site:
https://www.czernysystems.com

This document explains what Verbalyx charges, why, and how the money math
works. The implementation lives in two mirrored places:

- `apps/web/src/engine/pricing.ts` — pure TypeScript engine used for display
  quotes, entitlement checks and quota checks in the client.
- `apps/api/src/Verbalyx.Api/Services/BillingService.cs` with
  `Endpoints/BillingEndpoints.cs` — the server copy. **The backend defines
  pricing truth**; the client quote is display only and the server recomputes
  every quote before checkout.

No market statistics are claimed anywhere in this model. Prices are chosen
from internal logic (cost floor, commitment discount, household arithmetic),
stated plainly below so they can be argued with and changed in one place.

## The plans

| Plan | Price (USD) | Interval | Seats | Trial |
| --- | --- | --- | --- | --- |
| Free | $0 | — | 1 | — |
| Pro Monthly | $12.99 | month | 1 | 14 days |
| Pro Yearly | $79.99 ($6.67/mo effective) | year | 1 | 14 days |
| Lifetime | $199.99 | one-time | 1 | — |
| Family Monthly | $19.99 | month | up to 6 | 14 days |
| Family Yearly | $119.99 ($10.00/mo effective) | year | up to 6 | 14 days |

### Rationale

- **Pro Monthly $12.99 is the anchor.** A round consumer price point that
  keeps a month of unlimited lessons plus 100 server-scored speaking attempts
  a day comfortably above the per-user cost of speech scoring, hosting and
  support. Everything else is priced relative to it.
- **Pro Yearly $79.99 is about 6.2 monthly payments** — a 48.68% saving
  against twelve monthly payments ($155.88). The discount buys a year of
  retention and one transaction instead of twelve, and it is large enough to
  be an obvious decision for anyone who expects to still be learning in
  three months.
- **Lifetime $199.99 is 2.5 yearly payments.** A committed learner breaks
  even early in year three. Czerny Systems trades long-tail subscription
  revenue for upfront cash and goodwill. It is deliberately not cheap, and
  it includes every future language, so its price must survive the catalogue
  growing.
- **Family Monthly $19.99 is about 1.54 Pro seats for up to six seats.** A
  household of two already saves against two Pro plans ($25.98); the other
  four seats are the generosity that makes the plan easy to recommend.
- **Family Yearly $119.99 is 6.0 Family-monthly payments** ($10.00/month
  effective), the same yearly-commitment logic as Pro.
- **Free is a real product, not a demo:** 5 lessons a day, 3 scored speaking
  attempts a day, 1 language, leagues included. The limits bite exactly
  where Pro's value is (volume, speaking feedback, offline, all languages),
  so upgrading is about wanting more, not about escaping a crippled app.

### Entitlements and quotas

Features are a matrix (`FeatureKey` in the engine): `core-lessons`,
`all-languages`, `speaking-scoring`, `offline-packs`, `grammar-deep-dives`,
`culture-notes`, `script-trainer`, `realtime-duels`, `leagues`,
`mistake-review`, `ad-free`, `family-seats`, `priority-support`.

| Quota | Free | Pro / Family (per seat) / Lifetime |
| --- | --- | --- |
| Lessons per day | 5 | unlimited |
| Speaking scoring per day | 3 | 100 |
| Offline packs | 0 | 8 (every launch language) |
| Languages at once | 1 | 8 (every launch language) |

Speaking scoring is capped even on paid plans because it is the one feature
with real per-call server cost; 100 a day is far beyond a heavy practice
session while keeping worst-case cost bounded. Quotas reset at UTC midnight;
usage counters roll over by UTC day key.

## Money rules

- **Integer minor units everywhere** (cents). No float money crosses a
  function boundary; every multiplication rounds exactly once, explicitly.
- **Regional tiers** scale the USD base price: tier 1 pays 100%, tier 2 70%,
  tier 3 45%, tier 4 30%. Country assignment is a deliberate, reviewable
  table in code (about 70 countries), not a live index. Unknown countries
  default to tier 1 — no discount is granted without a decision. Example:
  Pro Monthly in India is tier 4, so $12.99 → $3.90 → ₹325.65 → charm-priced
  ₹325.99 before tax.
- **Currencies**: USD, EUR, GBP, CAD, AUD, JPY, BRL, MXN, INR, PLN, ZAR,
  NGN, converted from USD at a **labelled static snapshot rate**. The
  snapshot is for display quotes only; before go-live it must be replaced by
  a rates provider or, better, per-currency Stripe Prices so the charged
  amount is the displayed amount. Zero-decimal currencies (JPY) are handled
  by exponent, not special cases.
- **Charm pricing**: two-decimal currencies round to the nearest `.99`
  (ties round up by one cent). Zero-decimal currencies are untouched.
- Pipeline order is fixed: USD base → regional tier → currency conversion →
  charm rounding → discounts → tax.

## Discounts

A discount is percent or fixed (minor units), with a validity window, an
optional plan restriction, a minimum subtotal, an optional redemption cap,
and a stackable flag. Evaluation rules:

1. Unknown, expired, not-yet-valid, wrong-plan, below-minimum,
   cap-reached and duplicate codes are rejected **with a reason** that the
   UI can show; nothing fails silently.
2. At most one non-stackable code applies — the one worth most to the
   customer. The losers are reported as rejected, not dropped.
3. Stackable codes then apply on top. Percent codes apply before fixed
   codes, each on the running remainder.
4. The total discount never exceeds the subtotal; a quote never goes
   negative.

Discounts are managed through `PUT /api/v1/admin/pricing` (admin only) and
stored in the in-memory pricing config until the PostgreSQL snapshot work
persists them.

## Trials

14 days on Pro and Family (monthly and yearly), once per account, no trial
on Free or Lifetime. A quote with a trial shows the full total and
`dueTodayMinor: 0`. Trial reuse is refused by both the quote and the
subscription state machine guard, so a second trial cannot be started by
calling the API directly.

## Proration

Mid-cycle plan changes (`proratePlanChange` in the engine):

- **Same interval** (Pro Monthly → Family Monthly): credit the unused
  fraction of the old price, charge the same fraction of the new price,
  keep the renewal date. Halfway through a 30-day month: credit
  round($12.99 / 2) = $6.50, charge round($19.99 / 2) = $10.00, net $3.50
  charged now.
- **Interval change** (monthly → yearly or reverse): credit the unused
  fraction, charge the full new price, start a fresh period now. This
  matches how Stripe handles interval changes.
- **Downgrade** defaults to taking effect at period end with no money
  moving and no refund for the current period. An immediate downgrade
  credits the difference to the account balance for the next invoice; it is
  never refunded to the card automatically.
- Changes are clamped to the period bounds; changing to the same plan is a
  no-op. Every proration returns signed line items so the UI can show the
  arithmetic instead of a bare number.

## Tax (estimate only)

Quotes carry a small rate table (EU/UK VAT, Japan consumption tax, Australia
GST as tax-inclusive display; Canada GST and India GST added on top; US at
0 because sales tax varies by state). Every quote is labelled
`taxIsEstimate: true` and says **Stripe Tax calculates the final tax at
checkout**. Inclusive regions extract the tax portion for display
(`tax = total × rate / (1 + rate)`) instead of adding it.

## Subscription state machine

States: `none`, `trialing`, `active`, `past_due`, `canceled`, `expired`,
`lifetime`. Events: `start_trial`, `checkout_completed`,
`purchase_lifetime`, `payment_succeeded`, `payment_failed`,
`trial_ended_paid`, `trial_ended_unpaid`, `cancel`, `reactivate`,
`period_ended`, `grace_expired`, `refund`.

- Entitlements are live for `active` and `lifetime`; for `trialing` until
  the trial ends; for `canceled` until the period ends (cancel means "do
  not renew", not "cut off now"); for `past_due` through a 7-day grace
  window while payment retries run. Otherwise the account falls back to
  Free entitlements — it never loses the product entirely.
- Guards: a trial can start once per account; reactivation is only allowed
  while a canceled subscription is still in period; `lifetime` is terminal
  except for `refund`. Illegal transitions are refused with a reason.
- **Stripe is the billing authority.** State changes arrive only from
  signature-verified Stripe webhooks (or an explicit admin action). The
  client never declares itself subscribed.

## API surface

All under `/api/v1`, versioned like the rest of the API:

| Endpoint | Purpose |
| --- | --- |
| `GET /billing/plans?country=DE&currency=EUR` | Catalog with regional prices, features, quotas, and an honest `checkoutConfigured` flag |
| `GET /billing/quote?planId=pro-yearly&country=US&discountCodes=LAUNCH20&startTrial=true` | Server-computed quote with line items |
| `GET /billing/subscription` | Current user's subscription and effective plan (demo user labelled until real auth) |
| `POST /billing/checkout-session` | Creates a Stripe Checkout session at go-live; until then returns **501 not-configured** naming the missing env vars. It never returns a fake session or success. |
| `POST /billing/webhook` | Stripe webhook receiver (below) |
| `GET /admin/pricing` | Admin: current pricing config |
| `PUT /admin/pricing` | Admin: trial days, per-plan USD price overrides, discount catalog (validated; Free must stay free) |

### Webhook verification

`POST /billing/webhook` verifies the `Stripe-Signature` header exactly as
Stripe documents: HMAC-SHA256 over `"{timestamp}.{raw payload}"` using
`STRIPE_WEBHOOK_SECRET`, constant-time comparison, 300-second timestamp
tolerance against replay. Bad or stale signatures get 400 and change
nothing. Without the secret configured the endpoint returns 501 and
processes nothing. Events are idempotent by Stripe event id — a redelivery
is acknowledged as `duplicate-ignored` without re-applying.

Handled events: `checkout.session.completed` (reads `userId`/`planId` from
session metadata; Lifetime routes to `purchase_lifetime`),
`customer.subscription.updated` / `.deleted` (Stripe status mirrored
through the state machine guards), `invoice.paid`,
`invoice.payment_failed`. Unhandled types are acknowledged and ignored.

## Stripe go-live steps

Nothing here is live until these are done, in order:

1. **Create the Stripe account objects**: one Product per paid plan and a
   Price per plan (recurring monthly/yearly; one-time for Lifetime).
   Decide per-currency Prices vs USD-only with Stripe's conversion; if
   per-currency, generate them from the regional tier table so display and
   charge agree.
2. **Enable Stripe Tax** and register where required; quotes already tell
   the customer tax is finalised at checkout.
3. **Set env vars in the secret manager** (names only in code and docs):
   `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_PRO_MONTHLY`,
   `STRIPE_PRICE_PRO_YEARLY`, `STRIPE_PRICE_LIFETIME`,
   `STRIPE_PRICE_FAMILY_MONTHLY`, `STRIPE_PRICE_FAMILY_YEARLY`. Rotate the
   webhook secret per environment; test-mode and live-mode secrets differ.
4. **Implement session creation** in `POST /billing/checkout-session`:
   Stripe.net `SessionCreateOptions` with the plan's Price id,
   `Mode = subscription` (or `payment` for Lifetime), `AutomaticTax`
   enabled, `SubscriptionData.TrialPeriodDays` when the quote applied a
   trial, and metadata `userId` + `planId` on both the session and the
   subscription — the webhook handler already depends on that metadata.
   Apply discount codes as Stripe coupons/promotion codes, or keep the
   server-side discount engine and pass the discounted amount; do not run
   both. Until this step ships, the endpoint keeps returning honest 501s
   even with keys present.
5. **Register the webhook endpoint** in Stripe pointing at
   `https://www.czernysystems.com/api/v1/billing/webhook` (or the deployed
   API origin), subscribed to the four handled event types. Test with the
   Stripe CLI (`stripe listen --forward-to`) and test-mode events before
   live keys: checkout completion, payment failure → `past_due`, recovery,
   cancellation, trial end unpaid.
6. **Persist billing state**: move subscriptions, pricing config and
   processed webhook event ids from the in-memory store into PostgreSQL
   (the canonical store), so restarts and multiple instances stay correct.
   Keep the event-id uniqueness constraint in the database.
7. **Replace the currency snapshot** with per-currency Stripe Prices (step
   1) or a rates provider, and remove the snapshot note from quotes.
8. **Customer portal**: enable Stripe's billing portal for card updates,
   invoices and cancellation, and link it from account settings; portal
   changes arrive through the same webhook path.
9. **Reconcile before announcing**: run one real purchase per plan in live
   mode, confirm the webhook moved the subscription, the entitlements
   unlocked, and a refund returns the account to Free. Only then remove the
   not-configured copy from the pricing page.

## What is deliberately not claimed

- Checkout does not work yet, and the API says so (501) instead of faking
  success. No subscription can become `active` without a verified webhook.
- Currency rates and tax figures in quotes are labelled estimates.
- Regional tiers are a pricing decision table, not a measurement of any
  market.
- The demo subscription endpoint resolves the seeded demo user under demo
  auth and labels it; real accounts arrive with the identity provider work.
