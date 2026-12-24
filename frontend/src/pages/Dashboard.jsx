import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .catch((err) => setError(err.message || "Failed to load dashboard"))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    ["Total Complaints", stats.total],
    ["Pending", stats.pending],
    ["In Progress", stats.inProgress],
    ["Resolved", stats.resolved],
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Complaint Dashboard</h1>
          <p>Track campus facility complaints.</p>
        </div>
        <Link className="btn" to="/submit">
          + New Complaint
        </Link>
      </div>

      {error && <p className="panel error">{error}</p>}

      <section className="stats-grid">
        {cards.map(([label, value]) => (
          <div className="stat-card" key={label}>
            <p>{label}</p>
            <strong>{loading ? "..." : value}</strong>
          </div>
        ))}
      </section>

      <div className="panel welcome">
        <h2>Welcome to CampusCare</h2>
        <p>Submit and manage your campus complaints.</p>
        <Link to="/complaints">View All Complaints</Link>
      </div>
    </>
  );
}
