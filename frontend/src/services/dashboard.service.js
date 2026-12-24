const rawApi = import.meta.env.VITE_API_URL;
const API = (
  !rawApi || rawApi.includes("fsd3-mt2-9rq2.onrender.com")
    ? import.meta.env.PROD
      ? "https://fsd3-mt2-3-lc4j.onrender.com"
      : "http://localhost:5000"
    : rawApi
).replace(/\/$/, "");

export async function getDashboardStats() {
  const response = await fetch(`${API}/api/dashboard`);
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
