import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { searchProjects, getProject } from "./upstream.js";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..", "public");
const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8" };

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "content-type": type, "cache-control": "no-store", "x-content-type-options": "nosniff" });
  res.end(type.startsWith("application/json") ? JSON.stringify(body) : body);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (req.method === "GET" && url.pathname === "/api/projects") {
      const result = await searchProjects({
        q: url.searchParams.get("q") || undefined,
        activity: url.searchParams.get("activity") || undefined,
        country: url.searchParams.get("country") || undefined,
        vintage: url.searchParams.get("vintage") || undefined,
        page: Number(url.searchParams.get("page") || 1),
        page_size: Math.min(100, Number(url.searchParams.get("page_size") || 20))
      });
      return send(res, 200, result);
    }
    const detailMatch = url.pathname.match(/^\/api\/projects\/([A-Za-z0-9_-]{1,80})$/);
    if (req.method === "GET" && detailMatch) {
      return send(res, 200, await getProject(detailMatch[1]));
    }
    if (req.method === "GET" && url.pathname === "/health") {
      return send(res, 200, { app: "UWR XPRESS Agentic Gateway", mode: "read-only", api_configured: Boolean(process.env.UWR_API_BASE_URL) });
    }
    if (req.method === "GET") {
      const requested = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname.slice(1));
      const safe = normalize(requested).replace(/^([.][.][/\\])+/, "");
      if (safe.includes("..")) return send(res, 400, { error: "Invalid path" });
      const file = await readFile(join(root, safe));
      return send(res, 200, file, mime[extname(safe)] || "application/octet-stream");
    }
    return send(res, 405, { error: "Method not allowed" });
  } catch (error) {
    const status = error.code === "ENOENT" ? 404 : 502;
    return send(res, status, { error: error.message || "Gateway request failed" });
  }
});

const port = Number(process.env.PORT || 3000);
server.listen(port, () => process.stdout.write(`UWR XPRESS discovery app listening on http://localhost:${port}\n`));
