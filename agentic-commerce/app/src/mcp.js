import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { searchProjects, getProject } from "./upstream.js";

const server = new Server(
  { name: "uwr-xpress-agentic-gateway", version: "0.1.0" },
  { capabilities: { tools: {} } }
);

const tools = [
  {
    name: "search_projects",
    description: "Read-only search of current UWR XPRESS project listings. Requires the UWR-approved API adapter; never infer live availability from cached data.",
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "Project keyword or name" },
        activity: { type: "string", description: "Activity category supported by UWR" },
        country: { type: "string", description: "Country filter" },
        vintage: { type: "string", description: "Vintage year or range" },
        page: { type: "integer", minimum: 1, default: 1 },
        page_size: { type: "integer", minimum: 1, maximum: 100, default: 20 }
      }
    }
  },
  {
    name: "get_project",
    description: "Read-only retrieval of one authoritative UWR XPRESS project detail. Treat missing or inconsistent price/inventory as not purchasable.",
    inputSchema: {
      type: "object",
      properties: { project_id: { type: "string", minLength: 1, maxLength: 80 } },
      required: ["project_id"]
    }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    if (request.params.name === "search_projects") {
      const input = z.object({
        q: z.string().optional(),
        activity: z.string().optional(),
        country: z.string().optional(),
        vintage: z.string().optional(),
        page: z.number().int().min(1).optional(),
        page_size: z.number().int().min(1).max(100).optional()
      }).parse(request.params.arguments ?? {});
      const result = await searchProjects(input);
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    }
    if (request.params.name === "get_project") {
      const input = z.object({ project_id: z.string().min(1).max(80) }).parse(request.params.arguments ?? {});
      const result = await getProject(input.project_id);
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    }
    return { isError: true, content: [{ type: "text", text: "Unknown tool." }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: error.message || "UWR gateway request failed." }] };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
