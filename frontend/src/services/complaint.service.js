const rawApi = import.meta.env.VITE_API_URL;
const API = (
  !rawApi || rawApi.includes("fsd3-mt2-9rq2.onrender.com")
    ? import.meta.env.PROD
      ? "https://fsd3-mt2-3-lc4j.onrender.com"
      : "http://localhost:5000"
    : rawApi
).replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const text = await response.text();
  let data = null;
  try {
    if (text) data = JSON.parse(text);
  } catch {
    // non-JSON response
  }

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }

  return data;
}

export const getComplaints = () => request("/api/complaints");

export const getComplaint = (id) => request(`/api/complaints/${id}`);

export const createComplaint = (body) =>
  request("/api/complaints", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updateComplaint = (id, body) =>
  request(`/api/complaints/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const deleteComplaint = (id) =>
  request(`/api/complaints/${id}`, {
    method: "DELETE",
  });
