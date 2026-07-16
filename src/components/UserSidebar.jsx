import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaThLarge,
  FaUser,
  FaBox,
  FaExclamationTriangle,
  FaComments,
  FaBell,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";

import { getTranslation } from "../utils/translate";

function UserSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;
  const t = getTranslation();

  const links = [
    { to: "/user-dashboard", label: t.dashboard, icon: <FaThLarge /> },
    { to: "/user-profile", label: t.profile, icon: <FaUser /> },
    { to: "/products", label: t.products, icon: <FaBox /> },
    { to: "/user-orders", label: t.orders, icon: <FaBox /> },
    { to: "/raise-complaint", label: t.raiseComplaint, icon: <FaExclamationTriangle /> },
    { to: "/my-complaints", label: t.myComplaints, icon: <FaExclamationTriangle /> },
    { to: "/user-feedback", label: t.submitFeedback, icon: <FaComments /> },
    { to: "/user-notifications", label: t.notifications, icon: <FaBell /> },
    { to: "/user-settings", label: t.settings, icon: <FaCog /> },
  ];

  return (
    <div
      className="d-flex flex-column text-white p-3"
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #1e1b4b 0%, #0f0b29 100%)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="text-center py-4">
        <h4 className="fw-bold mb-0">CRM Portal</h4>
        <span className="small text-muted text-uppercase">
          User Terminal
        </span>
      </div>

      <hr className="bg-secondary opacity-25" />

      <ul className="nav nav-pills flex-column mb-auto gap-2">
        {links.map((link) => {
          const active = isActive(link.to);

          return (
            <li key={link.to} className="nav-item">
              <Link
                to={link.to}
                className="nav-link text-white d-flex align-items-center gap-3 px-3 py-2 rounded-3"
                style={{
                  backgroundColor: active
                    ? "rgba(99,102,241,0.15)"
                    : "transparent",
                  color: active ? "#818cf8" : "#d1d5db",
                  borderLeft: active
                    ? "3px solid #6366f1"
                    : "3px solid transparent",
                  transition: "0.3s",
                  fontWeight: active ? "700" : "500",
                }}
              >
                <span
                  style={{
                    color: active ? "#818cf8" : "#9ca3af",
                    fontSize: "18px",
                  }}
                >
                  {link.icon}
                </span>

                <span>{link.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <hr className="bg-secondary opacity-25" />

      <button
        className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2"
        style={{ borderRadius: "10px" }}
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        <span>{t.logout}</span>
      </button>
    </div>
  );
}

export default UserSidebar;