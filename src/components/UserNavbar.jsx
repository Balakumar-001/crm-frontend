import React, { useState, useEffect } from "react";
import { FaSun, FaMoon, FaUserCircle } from "react-icons/fa";

function UserNavbar() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [username, setUsername] = useState("User");

  useEffect(() => {
    const savedName = localStorage.getItem("username");
    if (savedName) {
      setUsername(savedName);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <nav className="navbar navbar-expand-lg px-4 border-bottom shadow-sm transition" 
         style={{
           backgroundColor: "var(--bg-secondary)",
           borderColor: "var(--border-color)",
           height: "70px"
         }}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <h4 className="fw-bold mb-0 text-indigo-600">Workspace Portal</h4>
        
        <div className="d-flex align-items-center gap-3">
          {/* Theme Toggle */}
          <div className="theme-toggle-container" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FaSun className="text-warning" /> : <FaMoon className="text-secondary" />}
            <span className="small fw-semibold text-secondary d-none d-sm-inline">
              {darkMode ? "Light Mode" : "Dark Mode"}
            </span>
          </div>

          <div className="d-flex align-items-center gap-2 border-start ps-3" style={{ borderColor: "var(--border-color)" }}>
            <FaUserCircle size={28} className="text-secondary" />
            <div className="d-none d-md-block text-start">
              <span className="fw-bold d-block text-primary small leading-none">{username}</span>
              <span className="text-muted small" style={{ fontSize: "11px" }}>Customer Portal</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default UserNavbar;