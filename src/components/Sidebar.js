import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/groups">Chit Groups</Link>
      <Link to="/members">Members</Link>
      <Link to="/payments">Payments</Link>
    </div>
  );
}
