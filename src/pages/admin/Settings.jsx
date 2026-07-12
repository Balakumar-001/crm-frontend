import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { useState, useEffect } from "react";
import axios from "axios";

function Settings() {

  const userId = 1;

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

      const response = await axios.get(
        `http://localhost:8080/api/settings/${userId}`
      );

      setNotifications(response.data.emailNotification);
      setEmailAlerts(response.data.smsNotification);
      setDarkMode(response.data.darkMode);
      setLanguage(response.data.language);
      setTimeZone(response.data.timeZone);

    } catch (error) {
      console.log(error);
    }

  };

  const saveSettings = async () => {

    try {

      await axios.put(
        "http://localhost:8080/api/settings",
        {
          userId,
          emailNotification: notifications,
          smsNotification: emailAlerts,
          darkMode,
          language,
          timeZone
        }
      );

      alert("Settings Saved Successfully");

    } catch (error) {

      console.log(error);

      alert("Failed to Save Settings");
    }

  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div
          className="container-fluid p-4"
          style={{
            minHeight: "100vh",
            backgroundColor: darkMode ? "#121212" : "#f8f9fa",
            color: darkMode ? "#ffffff" : "#000000",
            transition: "0.3s"
          }}
        >

          <h2 className="mb-4">⚙ Settings</h2>

          <div
            className="card shadow p-4"
            style={{
              backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
              color: darkMode ? "#ffffff" : "#000000",
              transition: "0.3s"
            }}
          >

            <h4 className="mb-4">Preferences</h4>

            {/* Notifications */}
            <div className="d-flex justify-content-between align-items-center mb-4">

              <div>
                <h6>Enable Notifications</h6>
                <small>Receive updates and alerts</small>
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

            {/* Dark Mode */}
            <div className="d-flex justify-content-between align-items-center mb-4">

              <div>
                <h6>Dark Mode</h6>
                <small>Switch between light and dark theme</small>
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

            {/* Email Alerts */}
            <div className="d-flex justify-content-between align-items-center mb-4">

              <div>
                <h6>Email Alerts</h6>
                <small>Receive email notifications</small>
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

            {/* Auto Backup */}
            <div className="d-flex justify-content-between align-items-center mb-4">

              <div>
                <h6>Auto Database Backup</h6>
                <small>Automatically backup CRM data</small>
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

            {/* Language */}

            <div className="mb-4">

              <label className="form-label fw-bold">
                Language
              </label>

              <select
                className="form-control"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >

                <option>English</option>
                <option>Tamil</option>
                <option>Hindi</option>

              </select>

            </div>

            {/* Time Zone */}

            <div className="mb-4">

              <label className="form-label fw-bold">
                Time Zone
              </label>

              <select
                className="form-control"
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

            <h4 className="mb-3">Current Status</h4>

            <table className="table table-bordered">

              <tbody>

                <tr>
                  <th>Notifications</th>
                  <td>{notifications ? "Enabled" : "Disabled"}</td>
                </tr>

                <tr>
                  <th>Dark Mode</th>
                  <td>{darkMode ? "Enabled" : "Disabled"}</td>
                </tr>

                <tr>
                  <th>Email Alerts</th>
                  <td>{emailAlerts ? "Enabled" : "Disabled"}</td>
                </tr>

                <tr>
                  <th>Auto Backup</th>
                  <td>{autoBackup ? "Enabled" : "Disabled"}</td>
                </tr>

                <tr>
                  <th>Language</th>
                  <td>{language}</td>
                </tr>

                <tr>
                  <th>Time Zone</th>
                  <td>{timeZone}</td>
                </tr>

              </tbody>

            </table>

            <div className="text-end">

              <button
                className="btn btn-success"
                onClick={saveSettings}
              >
                💾 Save Changes
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default Settings;