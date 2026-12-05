# UWR XPRESS Agentic Discovery App

A first runnable application scaffold for UWR XPRESS project discovery:

- Browser interface for searching projects and inspecting authoritative details.
- MCP server exposing `search_projects` and `get_project` to AI agents.
- One upstream adapter shared by the web app and MCP tools.

## Current status

**Read-only integration scaffold. Not connected to production UWR services.** The API paths in the adapter match the draft contract in `../api-contract.md`; UWR has not yet confirmed that these routes exist. The app intentionally does not scrape the public website or fabricate fallback inventory.

## Requirements

- Node.js 20+
- UWR-approved API base URL exposing the confirmed project search and detail endpoints

## Run the browser app

```sh
cd agentic-commerce/app
cp .env.example .env
# Edit .env and set UWR_API_BASE_URL to the approved API base URL.
npm install
UWR_API_BASE_URL=https://your-approved-api.example npm run web
```

Open `http://localhost:3000`.

## Run the MCP server

```sh
cd agentic-commerce/app
UWR_API_BASE_URL=https://your-approved-api.example npm install
UWR_API_BASE_URL=https://your-approved-api.example npm run mcp
```

Register the command with an MCP-capable agent host using the local Node executable and `src/mcp.js` as the entry point. Configure the environment variable in the host's secure environment settings. Do not put API credentials in source control.

## MCP tools

### `search_projects` — read-only

Optional filters: keyword, activity, country, vintage, page and page size.

### `get_project` — read-only

Retrieves one project using its UWR project identifier.

Both tools return upstream JSON and surface API errors. They do not create payment or retirement transactions.

## Not implemented yet

- Checkout intent creation
- Hosted payment checkout
- Payment webhook verification
- Retirement confirmation and certificate retrieval
- Wallet connection or transaction signing

These require UWR-approved backend contracts, authentication, sandbox credentials and end-to-end tests. Payment and retirement must remain separate states. A retirement is complete only when UWR's authoritative retirement record confirms it.

## Security

- No payment credentials, OTPs, seed phrases or private keys are collected.
- Browser responses are marked `no-store`.
- No transaction tools are exposed to agents in this version.
- Do not expose a privileged UWR API key in browser code. If authentication is required, add server-side secret handling and least-privilege access before deployment.
