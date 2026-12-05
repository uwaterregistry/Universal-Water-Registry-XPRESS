# UWR XPRESS Agent Workflow

## Goal

Let AI agents discover UWR XPRESS water-credit listings, explain project information and guide an eligible customer to the official marketplace checkout. The agent is a discovery and assistance layer; UWR XPRESS remains authoritative for customer eligibility, pricing, payment and retirement.

## Customer eligibility

UWR XPRESS's published buyer terms state that buyers must be at least 18 years old. The intended customer journey is therefore for adults only.

- Do not remove, skip, weaken or simulate the marketplace's age or other eligibility checks.
- Do not infer a customer's age from a card, wallet, agent profile or a prompt.
- Do not expose an agent tool that changes eligibility status.
- The official UWR XPRESS customer and checkout systems must perform any required age, identity, account and payment checks.
- The agent should receive only the minimum eligibility result needed to continue (for example, eligible / not eligible / verification required), not identity documents or unnecessary personal data.
- If eligibility is not confirmed by the official system, stop the transaction journey and direct the customer to UWR XPRESS support or the normal verification process.

## Recommended journey

1. **Discover** — call `search_projects` against the UWR-approved read API.
2. **Inspect** — call `get_project` and display the canonical project page, activity, location, vintage, source information and available documents.
3. **Validate** — check that the detailed project record contains a current price, currency, vintage and available quantity. Treat missing, stale or contradictory fields as not quoteable.
4. **Explain** — summarize the listing and disclose uncertainty. Do not describe a project as available to purchase based only on a listing-card summary.
5. **Hand off** — direct the customer to the official UWR XPRESS hosted checkout. Do not collect payment credentials or redirect to an unapproved URL.
6. **Confirm** — if UWR later provides an approved status API, report payment and retirement as separate states. Say “retired” only after the authoritative UWR retirement record confirms it.

## Listing validation rules

A listing is suitable for discovery when its project identity and canonical source URL are available. A listing is suitable for a quote only when the authoritative detail/quote service confirms all of the following:

- Project ID and project title
- Selected vintage
- Available quantity sufficient for the requested quantity
- Unit price and currency
- Quote retrieval time and expiry (for a quote)
- Canonical project detail URL

If any field is missing or the card and detail page disagree, return a clear warning and do not calculate or present a purchase total. Never substitute zero for a missing price or quantity.

## Agent tool boundary

Current tools are read-only:

- `search_projects`
- `get_project`

No age-verification bypass, eligibility override, payment, wallet signing, checkout creation or retirement-write tool is exposed by this prototype.

Any future transaction integration requires UWR's written approval, a documented API contract, sandbox credentials, server-side authorization, customer confirmation, idempotency, verified payment callbacks and authoritative retirement reconciliation. The customer must complete required checks through UWR XPRESS's official systems.
