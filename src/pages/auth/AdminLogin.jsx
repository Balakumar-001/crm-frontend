import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Swal from "sweetalert2";
import { FaLock, FaEnvelope, FaShieldAlt, FaArrowLeft } from "react-icons/fa";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("role", "admin");
      Swal.fire("Success", "Welcome back, Administrator!", "success");
      navigate("/dashboard");
    } else {
      Swal.fire("Access Denied", "Invalid Admin Email or Password", "error");
    }
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)"
      }}
    >
      <div className="card shadow-2xl p-5 fade-in-page bg-white" style={{ width: "450px", borderRadius: "24px" }}>
        
        <button
          className="btn btn-link text-slate-600 p-0 mb-4 d-flex align-items-center gap-2 text-decoration-none"
          onClick={() => navigate("/")}
        >
          <FaArrowLeft /> Portal Selection
        </button>

        <div className="text-center mb-4">
          <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-inline-flex p-3 mb-3">
            <FaShieldAlt size={32} />
          </div>
          <h2 className="fw-bold text-slate-900">Admin Authentication</h2>
          <p className="text-muted small">Access the control panel and customer relations engine</p>
        </div>

        <div className="d-flex flex-column gap-3">
          <div>
            <label className="form-label fw-semibold text-slate-700">Admin Email</label>
            <div className="input-group">
              <span className="input-group-text"><FaEnvelope className="text-muted" /></span>
              <input
                type="email"
                className="form-control"
                placeholder="admin@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="form-label fw-semibold text-slate-700">Access Key</label>
            <div className="input-group">
              <span className="input-group-text"><FaLock className="text-muted" /></span>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            className="premium-btn premium-btn-danger w-100 justify-content-center py-2.5 mt-3"
            onClick={handleLogin}
          >
            Authenticate Access
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;