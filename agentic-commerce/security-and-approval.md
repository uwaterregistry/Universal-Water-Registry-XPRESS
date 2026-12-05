# Security, Consent and Approval Policy

## Purpose

This policy governs AI-agent access to UWR XPRESS project information and the preparation of retirement checkouts.

## Access tiers

### Tier 1 — Discovery (read-only)

An agent may search listings and retrieve project details, vintages, source links and published information. It must clearly identify missing, stale or contradictory data.

### Tier 2 — Prepare checkout (pending intent)

An agent may request a server-side quote and create a pending checkout intent only after the user has reviewed the project, vintage, quantity and quoted total and has explicitly confirmed that exact order.

The user completes payment on the official UWR XPRESS hosted checkout. The agent must not collect card details, payment passwords, one-time codes or private keys.

### Tier 3 — Confirm retirement (read-only status)

The agent may retrieve the resulting order and retirement status. It must report retirement as complete only when UWR's authoritative retirement record confirms it.

## Explicit confirmation

Before preparing a checkout, show all of the following in one review:

- Project title and UWR project ID
- Project detail URL
- Activity type and location
- Vintage
- Quantity of RoUs
- Unit price and currency
- Fees, if any
- Total amount
- Quote timestamp and expiry
- Any data-quality warning

The confirmation must apply to that exact quote. A changed price, quantity, vintage or project requires a new review and confirmation.

## Prohibited agent behaviour

- No silent checkout or automatic repeat purchases.
- No use of a wallet or payment method without the user's explicit action.
- No collecting or storing payment credentials, card numbers, OTPs, seed phrases or private keys.
- No bypassing identity, eligibility, payment-provider or marketplace controls.
- No arbitrary checkout redirect URLs.
- No treating payment success as retirement confirmation.
- No changing a retirement purpose or customer declaration without user review.
- No representing a retirement as water neutrality or as a substitute for basin-specific water accounting.
- No mixing ordinary UWR XPRESS retirement with MitiW burn-and-tokenize or token trading.

## Technical safeguards

- Server-side quote calculation and inventory validation.
- Short-lived checkout sessions.
- Signed and verified payment webhooks.
- Idempotency on order creation and webhook processing.
- Rate limits and abuse monitoring.
- Least-privilege service credentials.
- Encryption in transit and at rest.
- Redaction of personal and payment data from logs.
- Audit trail for consent, quote, checkout, payment and retirement events.
- Reconciliation process for payment-confirmed but retirement-pending orders.
- Manual-review state for ambiguous or conflicting records.

## Environmental claims

The gateway reports marketplace and registry information. It does not independently verify project outcomes or determine whether a buyer's claims are appropriate. Provide links to UWR project records and supporting documents and distinguish project-reported, verified, issued and retired information.
