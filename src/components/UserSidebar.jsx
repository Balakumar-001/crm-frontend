import { Link, useNavigate } from "react-router-dom";

function UserSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        backgroundColor: "#111827",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 className="mb-4 text-center">User Panel</h2>

      <hr />

      <ul className="list-unstyled">

        <li className="mb-4">
          <Link
            to="/user-dashboard"
            className="text-white text-decoration-none"
          >
            Dashboard
          </Link>
        </li>

        <li className="mb-4">
          <Link
            to="/user-profile"
            className="text-white text-decoration-none"
          >
            Profile
          </Link>
        </li>

        <li className="mb-4">
          <Link
            to="/user-orders"
            className="text-white text-decoration-none"
          >
            Orders
          </Link>
        </li>

        <li className="mb-4">
          <Link
            to="/raise-complaint"
            className="text-white text-decoration-none"
          >
            Raise Complaint
          </Link>
        </li>

        <li className="mb-4">
  <Link
    to="/my-complaints"
    className="text-white text-decoration-none"
  >
     My Complaints
  </Link>
</li>

        <li className="mb-4">
          <Link
            to="/user-notifications"
            className="text-white text-decoration-none"
          >
            Notifications
          </Link>
        </li>

        <li className="mb-4">
          <Link
            to="/user-settings"
            className="text-white text-decoration-none"
          >
            Settings
          </Link>
        </li>

      </ul>

      <hr />

      <button
        className="btn btn-danger w-100 mt-3"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default UserSidebar;