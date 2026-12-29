const ENV_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

function getBaseUrl() {
  if (ENV_BASE_URL) return ENV_BASE_URL;
  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    return "http://localhost:5001/api";
  }
  return "";
}

async function request(path, options = {}) {
  const baseUrl = getBaseUrl();
  if (!baseUrl) {
    throw new Error("API backend not configured");
  }
  const url = `${baseUrl}${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

// ── Projects ──────────────────────────────────────────
export const getProjects = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/projects${qs ? `?${qs}` : ""}`);
};

export const getFeaturedProjects = (limit = 6) =>
  request(`/projects?featured=true&limit=${limit}`);

export const getProjectBySlug = (slug) => request(`/projects/${slug}`);

// ── Reels ─────────────────────────────────────────────
export const getReels = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/reels${qs ? `?${qs}` : ""}`);
};

// ── Messages ──────────────────────────────────────────
export const sendMessage = (body) =>
  request("/messages", { method: "POST", body: JSON.stringify(body) });
