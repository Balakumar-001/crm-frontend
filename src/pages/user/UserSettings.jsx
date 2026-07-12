// Settings.jsx

import { useState } from "react";
import {
  FaUserCog,
  FaLock,
  FaBell,
  FaPalette,
  FaGlobe,
  FaSave,
  FaUndo,
} from "react-icons/fa";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Settings() {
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const saveSettings = () => {
    if (
      settings.newPassword &&
      settings.newPassword !== settings.confirmPassword
    ) {
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "Confirm password doesn't match.",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Saved Successfully",
      text: "Settings updated.",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const resetSettings = () => {
    window.location.reload();
  };

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">

      <h2 className="fw-bold mb-4">⚙ Settings</h2>

      <div className="row">

        {/* Left Menu */}

        <div className="col-lg-3 mb-4">

          <div className="card shadow border-0 rounded-4">

            <div className="card-body">

              <div className="list-group list-group-flush">

                <button className="list-group-item list-group-item-action active">
                  <FaUserCog className="me-2" />
                  General
                </button>

                <button className="list-group-item list-group-item-action">
                  <FaLock className="me-2" />
                  Security
                </button>

                <button className="list-group-item list-group-item-action">
                  <FaBell className="me-2" />
                  Notifications
                </button>

                <button className="list-group-item list-group-item-action">
                  <FaPalette className="me-2" />
                  Appearance
                </button>

                <button className="list-group-item list-group-item-action">
                  <FaGlobe className="me-2" />
                  Language
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Right Content */}

        <div className="col-lg-9">

          {/* Password */}

          <div className="card shadow border-0 rounded-4 mb-4">

            <div className="card-header bg-white fw-bold fs-5">
              🔒 Change Password
            </div>

            <div className="card-body">

              <div className="row">

                <div className="col-md-4 mb-3">
                  <label>Current Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="currentPassword"
                    value={settings.currentPassword}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="newPassword"
                    value={settings.newPassword}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="confirmPassword"
                    value={settings.confirmPassword}
                    onChange={handleChange}
                  />
                </div>

              </div>

            </div>

          </div>

          {/* Notifications */}

          <div className="card shadow border-0 rounded-4 mb-4">

            <div className="card-header bg-white fw-bold fs-5">
              🔔 Notifications
            </div>

            <div className="card-body">

              <div className="form-check form-switch mb-3">

                <input
                  className="form-check-input"
                  type="checkbox"
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                />

                <label className="form-check-label">
                  Email Notifications
                </label>

              </div>

              <div className="form-check form-switch">

                <input
                  className="form-check-input"
                  type="checkbox"
                  name="smsNotifications"
                  checked={settings.smsNotifications}
                  onChange={handleChange}
                />

                <label className="form-check-label">
                  SMS Notifications
                </label>

              </div>

            </div>

          </div>

          {/* Appearance */}

          <div className="card shadow border-0 rounded-4 mb-4">

            <div className="card-header bg-white fw-bold fs-5">
              🎨 Appearance
            </div>

            <div className="card-body">

              <div className="form-check form-switch">

                <input
                  className="form-check-input"
                  type="checkbox"
                  name="darkMode"
                  checked={settings.darkMode}
                  onChange={handleChange}
                />

                <label className="form-check-label">
                  Enable Dark Mode
                </label>

              </div>

            </div>

          </div>

          {/* Language */}

          <div className="card shadow border-0 rounded-4 mb-4">

            <div className="card-header bg-white fw-bold fs-5">
              🌍 Regional Settings
            </div>

            <div className="card-body">

              <div className="row">

                <div className="col-md-6">

                  <label>Language</label>

                  <select
                    className="form-select"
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

                  <label>Time Zone</label>

                  <select
                    className="form-select"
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

          </div>

          {/* Buttons */}

          <div className="text-end">

            <button
              className="btn btn-secondary me-3 px-4"
              onClick={resetSettings}
            >
              <FaUndo className="me-2" />
              Cancel
            </button>

            <button
              className="btn btn-success px-5"
              onClick={saveSettings}
            >
              <FaSave className="me-2" />
              Save Changes
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}