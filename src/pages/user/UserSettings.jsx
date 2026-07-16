import React, { useState, useEffect } from "react";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import { FaUserCog, FaLock, FaBell, FaPalette, FaGlobe, FaSave, FaUndo } from "react-icons/fa";
import Swal from "sweetalert2";
import { getTranslation } from "../../utils/translate";

export default function UserSettings() {
  const [settings, setSettings] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    emailNotifications: true,
    smsNotifications: false,
    darkMode: false,
    language: "English",
    timezone: "Asia/Kolkata",
  });
  const t = getTranslation();

  useEffect(() => {
    const savedLang = localStorage.getItem("crm_lang") || "English";
    setSettings((prev) => ({
      ...prev,
      language: savedLang,
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const saveSettings = () => {
    if (settings.newPassword && settings.newPassword !== settings.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "Confirm password doesn't match.",
      });
      return;
    }

    localStorage.setItem("crm_lang", settings.language);

    Swal.fire({
      icon: "success",
      title: "Saved Successfully",
      text: `Settings updated. Language set to ${settings.language}.`,
      timer: 1500,
      showConfirmButton: false,
    });

    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  const resetSettings = () => {
    window.location.reload();
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container-fluid p-4 fade-in-page">
          <h2 className="fw-bold mb-4 text-indigo-900">⚙ {t.settings}</h2>

          <div className="row g-4">
            {/* Left Menu */}
            <div className="col-lg-3">
              <div className="premium-card bg-white p-3 shadow-sm">
                <div className="list-group list-group-flush">
                  <button className="list-group-item list-group-item-action active rounded-3 mb-1">
                    <FaUserCog className="me-2" /> {t.general}
                  </button>
                  <button className="list-group-item list-group-item-action rounded-3 mb-1">
                    <FaLock className="me-2" /> {t.security}
                  </button>
                  <button className="list-group-item list-group-item-action rounded-3 mb-1">
                    <FaBell className="me-2" /> {t.notifications}
                  </button>
                  <button className="list-group-item list-group-item-action rounded-3 mb-1">
                    <FaPalette className="me-2" /> {t.appearance}
                  </button>
                  <button className="list-group-item list-group-item-action rounded-3">
                    <FaGlobe className="me-2" /> {t.language}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="col-lg-9">
              {/* Password */}
              <div className="premium-card bg-white mb-4 shadow-sm">
                <h5 className="fw-bold mb-3 border-bottom pb-2">🔒 {t.changePassword}</h5>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label small text-muted">{t.currentPassword}</label>
                    <input
                      type="password"
                      className="premium-input"
                      name="currentPassword"
                      value={settings.currentPassword}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label small text-muted">{t.newPassword}</label>
                    <input
                      type="password"
                      className="premium-input"
                      name="newPassword"
                      value={settings.newPassword}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label small text-muted">{t.confirmPassword}</label>
                    <input
                      type="password"
                      className="premium-input"
                      name="confirmPassword"
                      value={settings.confirmPassword}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="premium-card bg-white mb-4 shadow-sm">
                <h5 className="fw-bold mb-3 border-bottom pb-2">🔔 {t.notifications}</h5>
                <div className="d-flex flex-column gap-3">
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="emailNotifications"
                      checked={settings.emailNotifications}
                      onChange={handleChange}
                    />
                    <label className="form-check-label text-dark">{t.emailNotifications}</label>
                  </div>

                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="smsNotifications"
                      checked={settings.smsNotifications}
                      onChange={handleChange}
                    />
                    <label className="form-check-label text-dark">{t.smsNotifications}</label>
                  </div>
                </div>
              </div>

              {/* Regional Settings */}
              <div className="premium-card bg-white mb-4 shadow-sm">
                <h5 className="fw-bold mb-3 border-bottom pb-2">🌍 {t.regionalSettings}</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small text-muted">{t.language}</label>
                    <select
                      className="form-select bg-light"
                      name="language"
                      value={settings.language}
                      onChange={handleChange}
                    >
                      <option>English</option>
                      <option>Tamil</option>
                      <option>Hindi</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small text-muted">{t.timezone}</label>
                    <select
                      className="form-select bg-light"
                      name="timezone"
                      value={settings.timezone}
                      onChange={handleChange}
                    >
                      <option>Asia/Kolkata</option>
                      <option>UTC</option>
                      <option>America/New_York</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="text-end">
                <button className="premium-btn premium-btn-secondary me-3" onClick={resetSettings}>
                  <FaUndo /> {t.reset}
                </button>
                <button className="premium-btn premium-btn-primary" onClick={saveSettings}>
                  <FaSave /> {t.save}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}