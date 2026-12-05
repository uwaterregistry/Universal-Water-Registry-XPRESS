const API_BASE = process.env.UWR_API_BASE_URL;

function apiUrl(path, params = {}) {
  if (!API_BASE) {
    throw new Error("UWR_API_BASE_URL is not configured. Ask UWR for the approved API base URL.");
  }
  const url = new URL(path, API_BASE.endsWith("/") ? API_BASE : API_BASE + "/");
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      url.searchParams.set(key, String(value));
    }
  }
  return url;
}

async function requestJson(path, params) {
  const response = await fetch(apiUrl(path, params), {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) {
    throw new Error(`UWR API returned HTTP ${response.status}`);
  }
  const type = response.headers.get("content-type") || "";
  if (!type.includes("application/json")) {
    throw new Error("UWR API did not return JSON. No listing data was accepted.");
  }
  return response.json();
}

export async function searchProjects({ q, activity, country, vintage, page = 1, page_size = 20 } = {}) {
  const data = await requestJson("/v1/projects", { q, activity, country, vintage, page, page_size });
  if (!data || !Array.isArray(data.items)) {
    throw new Error("Unexpected project-search response. Expected an items array.");
  }
  return data;
}

export async function getProject(projectId) {
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(projectId)) {
    throw new Error("Invalid project ID.");
  }
  return requestJson(`/v1/projects/${encodeURIComponent(projectId)}`);
}
