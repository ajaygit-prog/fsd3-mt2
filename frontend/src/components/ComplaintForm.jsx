import { useState } from "react";
import { createComplaint } from "../services/complaint.service";

const initial = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "Classroom",
  location: "",
  description: "",
};

const categories = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

export default function ComplaintForm() {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      await createComplaint(form);
      setMessage("Complaint submitted successfully!");
      setForm(initial);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <label>
        Student Name
        <input
          name="studentName"
          value={form.studentName}
          onChange={change}
          required
        />
      </label>

      <label>
        Roll Number
        <input
          name="rollNumber"
          value={form.rollNumber}
          onChange={change}
          required
        />
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={change}
          required
        />
      </label>

      <label>
        Category
        <select name="category" value={form.category} onChange={change}>
          {categories.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>

      <label className="full">
        Location
        <input
          name="location"
          value={form.location}
          onChange={change}
          required
        />
      </label>

      <label className="full">
        Description
        <textarea
          name="description"
          rows="5"
          value={form.description}
          onChange={change}
          required
        />
      </label>

      {error && <p className="error full">{error}</p>}
      {message && <p className="success full">{message}</p>}

      <button className="btn full" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Complaint"}
      </button>
    </form>
  );
}
