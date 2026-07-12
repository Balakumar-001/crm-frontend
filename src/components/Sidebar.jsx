import { Link, useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

  // Back Button
  const handleBack = () => {
    navigate(-1);
  };

  // Logout Button
  const handleLogout = () => {

    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {

      // Clear all saved data
      localStorage.clear();
      sessionStorage.clear();

      // Redirect to User/Admin Selection Page
      navigate("/", { replace: true });
    }
  };

  return (
    <div
      className="text-white p-3 shadow d-flex flex-column"
      style={{
        width: "250px",
        minHeight: "100vh",
        background: "linear-gradient(180deg,#1e293b,#0f172a)",
      }}
    >
      {/* Logo */}
      <div className="text-center mb-4">
        <h3 className="fw-bold">CRM System</h3>
        <hr className="text-light" />
      </div>

      {/* Menu */}
      <ul className="nav flex-column">

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/dashboard">
            📊 Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/customers">
            👥 Customers
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/leads">
            🎯 Leads
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/sales">
            💰 Sales
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/support">
            🛠 Support
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/communications">
            💬 Communications
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/complaints">
            📢 Complaints
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/reports">
            📈 Reports
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/profile">
            👤 Profile
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/settings">
            ⚙ Settings
          </Link>
        </li>

      </ul>

      {/* Welcome Card */}
      <div
        className="card mt-4 text-center"
        style={{
          backgroundColor: "#334155",
          color: "white",
          borderRadius: "15px",
        }}
      >
        <div className="card-body">
          <h5>Welcome Admin</h5>

          <p style={{ fontSize: "14px" }}>
            Manage customers and sales efficiently.
          </p>

          <button className="btn btn-warning btn-sm">
            Upgrade Plan
          </button>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="mt-auto">

        <hr className="text-light" />

        <button
          className="btn btn-secondary w-100 mb-3"
          onClick={handleBack}
        >
          ⬅ Back
        </button>

        <button
          className="btn btn-danger w-100"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </div>

    </div>
  );
}

export default Sidebar;