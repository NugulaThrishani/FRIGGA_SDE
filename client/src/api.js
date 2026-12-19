const API_BASE = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "The request could not be completed");
  return data;
}

export const issuesApi = {
  list: (params = "") => request(`/issues${params}`),
  create: (issue) => request("/issues", { method: "POST", body: JSON.stringify(issue) }),
  update: (id, updates) => request(`/issues/${id}`, { method: "PATCH", body: JSON.stringify(updates) }),
  remove: (id) => request(`/issues/${id}`, { method: "DELETE" })
};
