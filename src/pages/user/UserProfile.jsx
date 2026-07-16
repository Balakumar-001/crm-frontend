import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import { FaUserCircle, FaEnvelope, FaPhone, FaAward, FaEdit } from "react-icons/fa";

function UserProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    membership: ""
  });

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (loggedUser) {
      setUser(loggedUser);
    }
  }, []);

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">My Profile</h1>
              <p className="text-muted">Manage your personal details and account settings.</p>
            </div>
          </div>

          <div className="row g-4">
            {/* Left Card */}
            <div className="col-md-4">
              <div className="premium-card bg-white text-center p-4 shadow-sm">
                <div className="d-inline-flex bg-indigo-50 text-indigo-600 rounded-circle p-3 mb-3">
                  <FaUserCircle size={80} />
                </div>
                <h3 className="fw-bold text-gray-900 mb-1">{user.name}</h3>
                <span className="premium-badge badge-primary mb-3">Customer Account</span>
                <p className="text-muted small mb-0">Role: User</p>
              </div>
            </div>

            {/* Right Card */}
            <div className="col-md-8">
              <div className="premium-card bg-white p-4 shadow-sm">
                <h4 className="fw-bold mb-4 border-bottom pb-2">Account Profile Details</h4>
                <div className="premium-table-container mb-4">
                  <table className="premium-table">
                    <tbody>
                      <tr>
                        <td className="fw-bold text-muted">Name</td>
                        <td className="text-dark">{user.name}</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted"><FaEnvelope className="me-1" /> Email</td>
                        <td className="text-dark">{user.email}</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted"><FaPhone className="me-1" /> Phone</td>
                        <td className="text-dark">{user.phone || "No phone recorded"}</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted"><FaAward className="me-1" /> Membership Tier</td>
                        <td>
                          <span className="premium-badge badge-success">{user.membership || "Standard"}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="text-end">
                  <button className="premium-btn premium-btn-primary px-4 py-2" onClick={() => navigate("/edit-profile")}>
                    <FaEdit /> Edit Account Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;