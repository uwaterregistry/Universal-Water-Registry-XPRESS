# UWR XPRESS Agentic Retirement Gateway

**Status: integration specification / prototype phase. Not connected to production payments or retirement APIs.**

This project defines an agent-facing interface for discovering UWR XPRESS water-stewardship projects and preparing a user-authorised retirement checkout.

## Goal

Allow an AI assistant or agent to:

1. Search live UWR XPRESS project listings.
2. Retrieve the authoritative project detail and vintage-level availability.
3. Explain the project using source-linked facts.
4. Prepare a retirement checkout request for a specific quantity.
5. Return the official hosted checkout to the user for explicit approval.
6. Retrieve the final order and retirement confirmation after UWR XPRESS confirms completion.

The agent gateway must not invent availability, price, project evidence or retirement status. It must not mark a retirement complete based on a payment redirect, wallet signature or payment initiation alone.

## Important distinction

UWR XPRESS retirement is a marketplace/registry workflow. It is separate from MitiW tokenization and the UWR burn-and-tokenize process. This gateway is for discovering and retiring credits through UWR XPRESS; it must never tokenize or trade credits as part of a retirement order.

## Current implementation boundary

The public GitHub repository currently contains a README, not the UWR XPRESS application source or a documented public API. The live project listing is accessible at:

- https://uwrxpress.uwaterregistry.io/ProjectListing
- https://uwrxpress.uwaterregistry.io/FAQ
- https://www.uwaterregistry.io/RouListing

The production API routes, authentication model, payment callbacks/webhooks and retirement confirmation interface have not yet been supplied or verified. Therefore this repository starts with the contract and integration requirements. It does not scrape the website, simulate successful payments or claim to perform live retirements.

## Proposed architecture

```text
AI assistant / agent
        |
        | MCP tools (search, inspect, prepare checkout, status)
        v
UWR XPRESS Agent Gateway
        |
        +---- Project Catalog Adapter ------> UWR XPRESS live catalogue
        |
        +---- Project Detail Adapter -------> UWR XPRESS detail / vintage data
        |
        +---- Checkout Adapter --------------> Official UWR XPRESS checkout
        |
        +---- Order Status Adapter ----------> Payment + UWR retirement records
        |
        v
Source-linked result + official retirement confirmation
```

The gateway should be deployed by UWR or its authorised technology operator. It should not expose payment credentials, private keys or privileged marketplace credentials to an AI model.

## Initial agent tools

| Tool | Purpose | Side effect |
|---|---|---|
| `search_projects` | Search current projects by keyword, activity, country, vintage and other supported filters | Read-only |
| `get_project` | Retrieve current project details, price, vintage and available quantity | Read-only |
| `prepare_retirement` | Validate a requested quantity and create a pending checkout session | Creates a pending intent only |
| `get_retirement_status` | Retrieve pending/completed/failed status and confirmation reference | Read-only |

The gateway should return an official hosted checkout URL only after the server has revalidated the project, vintage, price and quantity. The user must review and explicitly approve the checkout on the official UWR XPRESS/payment page.

## Non-negotiable transaction controls

- No wallet connection or transaction signing by the AI agent in the initial release.
- No automatic purchase or retirement from an open-ended natural-language instruction.
- Show project name, UWR project ID, vintage, unit price, quantity, total, currency and fees before checkout.
- Revalidate price and availability immediately before creating checkout.
- Require an explicit user confirmation for each order.
- Use idempotency keys to prevent duplicate orders.
- Treat payment success and registry retirement as separate states.
- Mark an order as retired only after receiving and verifying the UWR retirement record.
- Return a retirement certificate/reference and source URL where the platform makes them available.
- Keep an auditable event log; never log card data, passwords, private keys or wallet secrets.
- Fail closed if any critical field is missing or inconsistent.

## Live-data discrepancy found during initial review

On 5 December 2026, the public listing page displayed the Kunnankalpalayam CETP project with INR 20 and 10,000 available RoUs. Its linked detail page displayed 10,000 RoUs for sale for vintage 2023, but also showed INR 0 per RoU and 0 available RoUs. These values are inconsistent.

This is exactly why an agent must not use listing-card values as a purchase quote. The detail/checkout service must provide a single authoritative, timestamped quote and reject stale or inconsistent catalogue data.

## Integration inputs required from UWR

Before production implementation, UWR needs to provide or identify:

1. The authorised live project-search/list endpoint.
2. The project-detail and vintage-level availability endpoint.
3. The authoritative price/quote endpoint.
4. The checkout-session creation endpoint and authentication method.
5. Payment-provider callback/webhook contract and signature verification method.
6. The registry retirement operation and its confirmation/read endpoint.
7. The permitted use of hosted checkout URLs and any marketplace rate limits.
8. A sandbox/test environment and test projects.
9. Privacy, retention, consent and customer-support requirements.
10. Confirmation of whether UWR wants MCP, REST, or both as the agent interface.

See [API contract](api-contract.md), [security and approval policy](security-and-approval.md), and [implementation checklist](implementation-checklist.md).

## Scope exclusions

- No MitiW minting, token transfers, swaps or liquidity operations.
- No claim that a marketplace listing or payment alone proves a completed retirement.
- No independent environmental verification by the gateway.
- No guarantee that a listed project is suitable for a particular buyer's water accounting or claims.
- No use of cached GitHub JSON as a live inventory feed.

## Official destinations

- UWR XPRESS project listings: https://uwrxpress.uwaterregistry.io/ProjectListing
- UWR registry project listings: https://www.uwaterregistry.io/RouListing
- UWR: https://www.uwaterregistry.io/
