# Implementation Checklist

## Phase 0 — Confirm the source system

- [ ] UWR identifies the production owner and technical contact for UWR XPRESS.
- [ ] Obtain authorised API documentation or access to the application backend.
- [ ] Confirm whether the marketplace exposes a supported project-search endpoint.
- [ ] Confirm authoritative project-detail, vintage, price and inventory fields.
- [ ] Confirm checkout provider and supported hosted-checkout flow.
- [ ] Confirm payment webhook signature verification.
- [ ] Confirm the registry retirement operation and how to query its final record.
- [ ] Obtain sandbox credentials and non-production test projects.
- [ ] Confirm data-protection, retention, consent and support policies.

## Phase 1 — Read-only discovery MVP

- [ ] Implement project search against the authoritative marketplace source.
- [ ] Implement project detail and vintage retrieval.
- [ ] Return source URLs and retrieval timestamps.
- [ ] Reject inconsistent or stale price/inventory values.
- [ ] Expose REST endpoints.
- [ ] Expose MCP tools: search_projects and get_project.
- [ ] Test pagination, filtering, unavailable projects and malformed source data.

## Phase 2 — Checkout preparation

- [ ] Implement authoritative quote retrieval.
- [ ] Implement server-side total calculation.
- [ ] Implement pending retirement intents with idempotency.
- [ ] Return a short-lived official hosted-checkout URL.
- [ ] Require explicit confirmation of the exact quote.
- [ ] Test price changes, inventory changes, duplicate requests and expiry.

## Phase 3 — Payment and retirement reconciliation

- [ ] Verify payment-provider webhooks.
- [ ] Match payment to the pending intent.
- [ ] Invoke or observe the authorised UWR retirement process.
- [ ] Confirm retirement from the registry's authoritative record.
- [ ] Expose retirement status and confirmation reference.
- [ ] Test failed payments, delayed webhooks, duplicate webhooks and manual review.

## Phase 4 — Agent integrations and release

- [ ] Publish MCP server instructions and tool schemas.
- [ ] Publish API documentation and rate limits.
- [ ] Add monitoring, alerting and audit logs.
- [ ] Complete security and privacy review.
- [ ] Complete UWR business/legal approval.
- [ ] Launch read-only beta before enabling checkout preparation.
- [ ] Enable production checkout only after end-to-end retirement reconciliation passes.

## Acceptance criteria

A production-ready agent integration must:

1. Return only live, source-backed project information.
2. Detect and reject price or inventory conflicts.
3. Require explicit user confirmation for each checkout.
4. Never store or expose payment secrets.
5. Distinguish pending payment, confirmed payment and confirmed retirement.
6. Return an official retirement reference only after authoritative confirmation.
7. Prevent duplicate orders and duplicate retirement processing.
