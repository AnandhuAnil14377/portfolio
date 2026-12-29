const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

// Auth
export const login = (email, password) =>
  request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });

export const getMe = () => request("/auth/me");

// Projects (admin)
export const getProjects = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/projects${qs ? `?${qs}` : ""}`);
};
export const createProject = (data) =>
  request("/projects", { method: "POST", body: JSON.stringify(data) });
export const updateProject = (id, data) =>
  request(`/projects/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteProject = (id) =>
  request(`/projects/${id}`, { method: "DELETE" });
export const toggleFeatured = (id) =>
  request(`/projects/${id}/toggle-featured`, { method: "PATCH" });

// Messages
export const getMessages = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/messages${qs ? `?${qs}` : ""}`);
};
export const getMessage = (id) => request(`/messages/${id}`);
export const markRead = (id) =>
  request(`/messages/${id}/read`, { method: "PATCH" });
export const deleteMessage = (id) =>
  request(`/messages/${id}`, { method: "DELETE" });

// Reels
export const getReels = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/reels${qs ? `?${qs}` : ""}`);
};
export const createReel = (data) =>
  request("/reels", { method: "POST", body: JSON.stringify(data) });
export const updateReel = (id, data) =>
  request(`/reels/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteReel = (id) =>
  request(`/reels/${id}`, { method: "DELETE" });
