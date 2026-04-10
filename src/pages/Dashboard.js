import Header from "../components/Header";
import { Link } from "react-router-dom";
import "../styles/dashboard.css";

export default function Dashboard() {
  return (
    <div className="dash-root">
      <Header />

      <div className="dash-body">
        {/* Sidebar */}
        <aside className="dash-sidebar">
          <div className="menu-title">Navigation</div>

          <Link to="/groups" className="menu-item">
            📊 Chit Groups
          </Link>

          <Link to="/members" className="menu-item">
            👥 Members
          </Link>

          <Link to="/payments" className="menu-item">
            💰 Payments
          </Link>
        </aside>

        {/* Content */}
        <main className="dash-content">
          <h2 className="dash-heading">Dashboard Overview</h2>
          <p className="dash-sub">Welcome to VP Chits admin panel.</p>

          {/* KPI Cards */}
          <div className="kpi-grid">
            <div className="kpi-card gold">
              <span>Chit Groups</span>
              <h3>12</h3>
            </div>

            <div className="kpi-card blue">
              <span>Members</span>
              <h3>148</h3>
            </div>

            <div className="kpi-card dark">
              <span>Total Collection</span>
              <h3>₹18,50,000</h3>
            </div>
          </div>

          {/* Info Section */}
          <div className="info-glass">
            <h4>System Status</h4>
            <p>
              All systems operational. You can manage chit groups,
              members, and monthly payments from this dashboard.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}