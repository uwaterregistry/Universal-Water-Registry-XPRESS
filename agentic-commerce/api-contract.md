# Proposed API Contract

**Draft only.** These are proposed interface shapes, not existing UWR XPRESS endpoints. Do not call them in production until UWR confirms and implements the corresponding services.

## Design principles

- Read project and inventory data from UWR XPRESS, not from a locally maintained static catalogue.
- Use the project detail and vintage-level data as the basis for a quote.
- Keep discovery read-only.
- Separate checkout preparation, payment confirmation and registry retirement.
- Return provenance for every project-specific field.
- Use decimal-safe money values (currency plus decimal string), not floating-point arithmetic.
- Return UTC timestamps in ISO 8601 format.
- Every write operation must support an idempotency key.

## Proposed REST routes

### GET /v1/projects

Query parameters (only those supported by the live marketplace should be exposed):

- `q`: keyword
- `activity`: project activity category
- `country`: country filter
- `vintage`: vintage year or range
- `page`, `page_size`: pagination

Example response:

```json
{
  "items": [
    {
      "project_id": "UWR-475",
      "title": "Example project title",
      "activity": "ETP/STP With Gainful End Use",
      "country": "India",
      "listing_url": "https://uwrxpress.uwaterregistry.io/ProjectListing",
      "detail_url": "https://uwrxpress.uwaterregistry.io/ProjectListing/Details?id=...",
      "inventory_status": "requires_detail_check"
    }
  ],
  "page": 1,
  "page_size": 20,
  "has_more": false,
  "source": {
    "system": "UWR XPRESS",
    "retrieved_at": "2026-12-05T00:00:00Z"
  }
}
```

Example values are illustrative and must not be treated as a live project record or offer.

### GET /v1/projects/{project_id}

Return the project description, UWR project identifier, location, activity type, available vintages, current sale quantity, unit price, currency, project/detail URLs and last-updated time. Include verification/report links only when they are supplied by the authoritative source.

If price or available quantity is missing or contradictory, return `quote_eligible: false` with a machine-readable reason. Do not fill gaps with listing-card values.

### POST /v1/retirement-intents

Creates a pending checkout intent; it does not charge the customer and does not retire credits.

Required request fields:

- `project_id`
- `vintage`
- `quantity` (positive integer)
- `idempotency_key`
- `customer_consent` (must represent an explicit, current user confirmation)
- `return_url` (allow-listed by UWR; never accept arbitrary redirect targets)

The server must re-fetch the project and quote, verify that the vintage is offered, check quantity and calculate the total server-side.

Example response:

```json
{
  "intent_id": "intent_example",
  "status": "awaiting_user_checkout",
  "quote": {
    "project_id": "UWR-000",
    "vintage": "2025",
    "quantity": 10,
    "unit_price": "2.00",
    "currency": "INR",
    "subtotal": "20.00",
    "fees": "0.00",
    "total": "20.00",
    "quoted_at": "2026-12-05T00:00:00Z",
    "expires_at": "2026-12-05T00:10:00Z"
  },
  "checkout_url": "https://uwrxpress.uwaterregistry.io/",
  "warning": "Review the quote and complete checkout on the official UWR XPRESS page."
}
```

All identifiers, URLs, timestamps and amounts in this example are placeholders.

### GET /v1/retirement-intents/{intent_id}

Returns one of:

- `awaiting_user_checkout`
- `payment_pending`
- `payment_confirmed_retirement_pending`
- `retired`
- `failed`
- `expired`
- `manual_review`

A `retired` response must include a UWR retirement reference, retirement timestamp, quantity, project/vintage, and an official confirmation URL or certificate reference where available.

Payment-provider success alone must never produce `retired`.

## Proposed MCP tool mapping

| MCP tool | REST operation |
|---|---|
| `search_projects` | GET /v1/projects |
| `get_project` | GET /v1/projects/{project_id} |
| `prepare_retirement` | POST /v1/retirement-intents |
| `get_retirement_status` | GET /v1/retirement-intents/{intent_id} |

MCP descriptions must clearly label which tools are read-only and which create a pending checkout intent.

## Error model

Use stable machine-readable codes:

- `PROJECT_NOT_FOUND`
- `VINTAGE_NOT_AVAILABLE`
- `INSUFFICIENT_QUANTITY`
- `PRICE_UNAVAILABLE`
- `INVENTORY_UNVERIFIED`
- `QUOTE_EXPIRED`
- `PRICE_CHANGED`
- `CHECKOUT_UNAVAILABLE`
- `DUPLICATE_REQUEST`
- `PAYMENT_NOT_CONFIRMED`
- `RETIREMENT_NOT_CONFIRMED`
- `MANUAL_REVIEW_REQUIRED`

When price or inventory cannot be verified, fail closed and direct the user to the official listing/detail page.

## Data provenance

Each response should identify:

- Source system
- Source record/project ID
- Canonical project detail URL
- Retrieval timestamp
- Quote timestamp and expiry, if applicable
- Last source update timestamp, if available

The agent must not claim a project is currently purchasable unless the authoritative quote/checkout service confirms it.
