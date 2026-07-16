import React from "react";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import { FaBell } from "react-icons/fa";

function UserNotifications() {
  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex align-items-center gap-2 mb-4">
            <FaBell className="text-primary" />
            <h2 className="fw-bold mb-0">Notifications</h2>
          </div>

          <div className="premium-card bg-white shadow-sm d-flex flex-column gap-3">
            <div className="alert alert-success border-0 mb-0 shadow-sm d-flex align-items-center gap-2 text-dark" style={{ backgroundColor: "rgba(16, 185, 129, 0.12)" }}>
              <span>✅</span>
              <span>Order #1001 delivered successfully.</span>
            </div>

            <div className="alert alert-warning border-0 mb-0 shadow-sm d-flex align-items-center gap-2 text-dark" style={{ backgroundColor: "rgba(245, 158, 11, 0.12)" }}>
              <span>⚠️</span>
              <span>Your subscription expires in 5 days.</span>
            </div>

            <div className="alert alert-info border-0 mb-0 shadow-sm d-flex align-items-center gap-2 text-dark" style={{ backgroundColor: "rgba(6, 182, 212, 0.12)" }}>
              <span>ℹ️</span>
              <span>New offers are available for Premium users.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserNotifications;