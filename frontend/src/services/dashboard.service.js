const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(
  /\/$/,
  "",
);

export async function getDashboardStats() {
  const response = await fetch(`${API}/api/dashboard`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}
