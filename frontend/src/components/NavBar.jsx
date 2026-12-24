import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink className="brand" to="/">
          CampusCare
        </NavLink>

        <nav>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/submit">Submit Complaint</NavLink>
          <NavLink to="/complaints">All Complaints</NavLink>
        </nav>
      </div>
    </header>
  );
}
