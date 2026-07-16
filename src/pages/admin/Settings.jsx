import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import axios from "axios";
import Swal from "sweetalert2";
import { FaSave, FaCog, FaDatabase } from "react-icons/fa";
import { getTranslation } from "../../utils/translate";

function Settings() {
  const userId = 1;
  const t = getTranslation();

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [autoBackup, setAutoBackup] = useState(false);

  const [language, setLanguage] = useState("English");
  const [timeZone, setTimeZone] = useState("Asia/Kolkata");

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/settings/${userId}`);
      setNotifications(response.data.emailNotification);
      setEmailAlerts(response.data.smsNotification);
      setDarkMode(response.data.darkMode);
      
      const savedLang = localStorage.getItem("crm_lang") || response.data.language || "English";
      setLanguage(savedLang);
      setTimeZone(response.data.timeZone);
      
      // Update body class accordingly
      if (response.data.darkMode) {
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const saveSettings = async () => {
    try {
      await axios.put("http://localhost:8080/api/settings", {
        userId,
        emailNotification: notifications,
        smsNotification: emailAlerts,
        darkMode,
        language,
        timeZone,
      });

      // Update body class
      if (darkMode) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
      } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
      }

      localStorage.setItem("crm_lang", language);
      Swal.fire("Saved", "Settings Saved Successfully!", "success");
      
      setTimeout(() => {
        window.location.reload();
      }, 1200);
    } catch (error) {
      console.log(error);
      Swal.fire("Error", "Failed to Save Settings", "error");
    }
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <h2 className="fw-bold mb-4"><FaCog className="me-2 text-primary" /> {t.settings}</h2>

          <div className="premium-card bg-white p-4 shadow-sm mb-4">
            <h4 className="fw-bold mb-4 border-bottom pb-2">System Preferences</h4>

            {/* Notifications Toggle */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h6 className="fw-bold mb-1">{t.enableNotifications}</h6>
                <small className="text-muted">{t.enableNotificationsSub}</small>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                />
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h6 className="fw-bold mb-1">{t.forceDarkTheme}</h6>
                <small className="text-muted">{t.forceDarkThemeSub}</small>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                />
              </div>
            </div>

            {/* Email Alerts Toggle */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h6 className="fw-bold mb-1">{t.broadcastEmailAlerts}</h6>
                <small className="text-muted">{t.broadcastEmailAlertsSub}</small>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={() => setEmailAlerts(!emailAlerts)}
                />
              </div>
            </div>

            {/* Auto Backup Toggle */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h6 className="fw-bold mb-1"><FaDatabase className="me-1 text-muted" /> {t.autoDbBackup}</h6>
                <small className="text-muted">{t.autoDbBackupSub}</small>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={autoBackup}
                  onChange={() => setAutoBackup(!autoBackup)}
                />
              </div>
            </div>

            {/* Language Select */}
            <div className="mb-4">
              <label className="form-label fw-bold small text-muted">{t.language}</label>
              <select
                className="form-select bg-light"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Tamil</option>
                <option>Hindi</option>
              </select>
            </div>

            {/* Time Zone Select */}
            <div className="mb-4">
              <label className="form-label fw-bold small text-muted">{t.timezone}</label>
              <select
                className="form-select bg-light"
                value={timeZone}
                onChange={(e) => setTimeZone(e.target.value)}
              >
                <option>Asia/Kolkata</option>
                <option>Asia/Dubai</option>
                <option>Europe/London</option>
                <option>America/New_York</option>
              </select>
            </div>

            <hr />

            <h4 className="fw-bold mb-3 mt-4 text-indigo-900">{t.currentSetupStatus}</h4>
            <div className="premium-table-container mb-4">
              <table className="premium-table">
                <tbody>
                  <tr>
                    <td className="fw-bold text-muted">{t.sysNotifications}</td>
                    <td>{notifications ? <span className="premium-badge badge-success">Enabled</span> : <span className="premium-badge badge-danger">Disabled</span>}</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">{t.darkThemeStyle}</td>
                    <td>{darkMode ? <span className="premium-badge badge-success">Enabled</span> : <span className="premium-badge badge-danger">Disabled</span>}</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">{t.emailAlertLogs}</td>
                    <td>{emailAlerts ? <span className="premium-badge badge-success">Enabled</span> : <span className="premium-badge badge-danger">Disabled</span>}</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">{t.dbBackupStatus}</td>
                    <td>{autoBackup ? <span className="premium-badge badge-success">Enabled</span> : <span className="premium-badge badge-danger">Disabled</span>}</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">{t.sysLanguage}</td>
                    <td>{language}</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-muted">{t.timezoneConfig}</td>
                    <td>{timeZone}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="text-end">
              <button className="premium-btn premium-btn-primary px-4 py-2.5" onClick={saveSettings}>
                <FaSave /> {t.savePreferences}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;