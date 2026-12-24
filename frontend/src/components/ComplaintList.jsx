import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ComplaintList({ complaints, onDelete }) {
  if (!complaints.length) {
    return <div className="panel">No complaints found.</div>;
  }

  return (
    <div className="panel table-wrap">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll Number</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.studentName}</td>
              <td>{c.rollNumber}</td>
              <td>{c.category}</td>
              <td>{c.location}</td>
              <td>
                <StatusBadge status={c.status} />
              </td>
              <td>
                <Link to={`/complaints/${c._id}`}>View</Link>
                <button className="delete-btn" onClick={() => onDelete(c._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
