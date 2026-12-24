import { useEffect, useMemo, useState } from "react";
import ComplaintList from "../components/ComplaintList";
import { deleteComplaint, getComplaints } from "../services/complaint.service";

export default function Complaints() {
  const [items, setItems] = useState([]);
  const [roll, setRoll] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    getComplaints()
      .then(setItems)
      .catch((err) => alert(err.message));
  }, []);

  async function remove(id) {
    if (!window.confirm("Delete this complaint?")) return;

    try {
      await deleteComplaint(id);
      setItems(await getComplaints());
    } catch (err) {
      alert(err.message);
    }
  }

  const filtered = useMemo(() => {
    return items.filter(
      (c) =>
        c.rollNumber.toLowerCase().includes(roll.toLowerCase()) &&
        (!category || c.category === category) &&
        (!status || c.status === status),
    );
  }, [items, roll, category, status]);

  return (
    <>
      <h1>All Complaints</h1>

      <div className="filters panel">
        <input
          placeholder="Search by roll number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {[
            "Classroom",
            "Laboratory",
            "Library",
            "Washroom",
            "Electricity",
            "Internet",
            "Other",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Statuses</option>
          {["Pending", "In Progress", "Resolved"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>

      <ComplaintList complaints={filtered} onDelete={remove} />
    </>
  );
}
