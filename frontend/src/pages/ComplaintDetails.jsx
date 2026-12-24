import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getComplaint, updateComplaint } from "../services/complaint.service";

export default function ComplaintDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    getComplaint(id)
      .then((data) => {
        setItem(data);
        setStatus(data.status);
      })
      .catch((err) => alert(err.message));
  }, [id]);

  async function save() {
    try {
      const updated = await updateComplaint(id, {
        ...item,
        status,
      });
      setItem(updated);
      alert("Status updated!");
    } catch (err) {
      alert(err.message);
    }
  }

  if (!item) return <p>Loading...</p>;

  return (
    <div className="panel details">
      <Link to="/complaints">Back</Link>
      <h1>Complaint Details</h1>

      <p>
        <b>Student:</b> {item.studentName}
      </p>
      <p>
        <b>Roll Number:</b> {item.rollNumber}
      </p>
      <p>
        <b>Email:</b> {item.email}
      </p>
      <p>
        <b>Category:</b> {item.category}
      </p>
      <p>
        <b>Location:</b> {item.location}
      </p>
      <p>
        <b>Description:</b> {item.description}
      </p>
      <p>
        <b>Current Status:</b> <StatusBadge status={item.status} />
      </p>

      <label>Update Status</label>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>

      <button className="btn" onClick={save}>
        Save Status
      </button>
    </div>
  );
}
