import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaThLarge,
  FaUsers,
  FaBullseye,
  FaMoneyBillWave,
  FaTools,
  FaExclamationCircle,
  FaChartBar,
  FaUser,
  FaCog,
  FaChevronLeft,
  FaSignOutAlt,
  FaStar
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    navigate(-1);
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.clear();
      sessionStorage.clear();
      navigate("/", { replace: true });
    }
  };

  const isActive = (path) => location.pathname === path;

  // Language translations
  const lang = localStorage.getItem("crm_lang") || "English";
  const translations = {
    English: {
      dashboard: "Dashboard",
      customers: "Customers",
      leads: "Leads",
      sales: "Sales",
      support: "Support",
      communications: "Communications",
      complaints: "Complaints",
      feedback: "AI Feedback",
      reports: "Reports",
      profile: "Profile",
      settings: "Settings",
      logout: "Logout",
      back: "Back"
    },
    Tamil: {
      dashboard: "டாஷ்போர்டு",
      customers: "வாடிக்கையாளர்கள்",
      leads: "லீட்ஸ் (Leads)",
      sales: "விற்பனை (Sales)",
      support: "ஆதரவு (Support)",
      communications: "தொடர்புகள்",
      complaints: "புகார்கள்",
      feedback: "AI கருத்து",
      reports: "அறிக்கைகள்",
      profile: "சுயவிவரம்",
      settings: "அமைப்புகள்",
      logout: "வெளியேறு",
      back: "பின்னால்"
    },
    Hindi: {
      dashboard: "डैशबोर्ड",
      customers: "ग्राहकों",
      leads: "लीड्स (Leads)",
      sales: "बिक्री (Sales)",
      support: "समर्थन (Support)",
      communications: "संचार",
      complaints: "शिकायतें",
      feedback: "AI प्रतिक्रिया",
      reports: "रिपोर्ट",
      profile: "प्रोफाइल",
      settings: "सेटिंग्स",
      logout: "लॉग आउट",
      back: "पीछे"
    }
  };
  const t = translations[lang] || translations.English;

  const links = [
    { to: "/dashboard", label: t.dashboard, icon: <FaThLarge /> },
    { to: "/customers", label: t.customers, icon: <FaUsers /> },
    { to: "/leads", label: t.leads, icon: <FaBullseye /> },
    { to: "/sales", label: t.sales, icon: <FaMoneyBillWave /> },
    { to: "/support", label: t.support, icon: <FaTools /> },
    { to: "/complaints", label: t.complaints, icon: <FaExclamationCircle /> },
    { to: "/admin-feedback", label: t.feedback, icon: <FaStar /> },
    { to: "/reports", label: t.reports, icon: <FaChartBar /> },
    { to: "/profile", label: t.profile, icon: <FaUser /> },
    { to: "/settings", label: t.settings, icon: <FaCog /> },
  ];

  return (
    <div
      className="d-flex flex-column text-white p-3 shadow-lg"
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
        borderRight: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="text-center py-4">
        <h4 className="fw-bold mb-0">CRM Dashboard</h4>
        <span className="small text-muted">Administrator</span>
      </div>

      <hr className="bg-secondary opacity-25" />

      <ul className="nav nav-pills flex-column mb-auto gap-1">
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
                  color: active ? "#818cf8" : "#94a3b8",
                  borderLeft: active
                    ? "3px solid #6366f1"
                    : "3px solid transparent",
                  transition: "0.3s",
                  fontWeight: active ? "700" : "500",
                }}
              >
                <span
                  style={{
                    color: active ? "#818cf8" : "#64748b",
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

      <div className="d-flex flex-column gap-2 mt-auto">
        <button
          className="btn btn-outline-secondary btn-sm d-flex align-items-center justify-content-center gap-2"
          onClick={handleBack}
        >
          <FaChevronLeft />
          {t.back}
        </button>

        <button
          className="btn btn-danger btn-sm d-flex align-items-center justify-content-center gap-2"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          {t.logout}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;