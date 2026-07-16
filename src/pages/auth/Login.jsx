import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { FaUser, FaEnvelope, FaPhone, FaLock, FaSignInAlt, FaUserPlus } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const validateUsername = (username) => {
    return username.length >= 8;
  };

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleLogin = () => {
    console.log("Login button clicked");

    if (!validateUsername(username)) {
      Swal.fire("Warning", "Username must contain at least 8 characters.", "warning");
      return;
    }

    if (email.trim() === "") {
      Swal.fire("Warning", "Please enter your email.", "warning");
      return;
    }

    if (phone.trim() === "") {
      Swal.fire("Warning", "Please enter your phone number.", "warning");
      return;
    }

    if (!validatePassword(password)) {
      Swal.fire(
        "Invalid Password",
        "Password must contain:\n• Minimum 8 characters\n• One uppercase letter\n• One lowercase letter\n• One number\n• One special character",
        "error"
      );
      return;
    }

    const user = {
      id: 1,
      name: username,
      email: email,
      phone: phone,
      membership: "Premium",
    };

    axios.post("http://localhost:8080/api/leads/register", {
      name: username,
      email: email,
      phone: phone
    })
    .then((res) => {
      // Use database returned user ID if applicable
      if (res.data && res.data.id) {
        user.id = res.data.id;
      }
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("username", username);
      localStorage.setItem("userId", String(user.id));
      localStorage.setItem("role", "user");
      Swal.fire("Success", "Login Successful!", "success");
      navigate("/user-dashboard");
    })
    .catch((err) => {
      console.error(err);
      // Fallback local storage setting if backend is starting up or fails
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("username", username);
      localStorage.setItem("userId", "1");
      localStorage.setItem("role", "user");
      Swal.fire("Success", "Login Successful (Offline Mode)!", "success");
      navigate("/user-dashboard");
    });
  };

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #2563eb 100%)",
      }}
    >
      <div className="row w-100 justify-content-center align-items-center fade-in-page" style={{ maxWidth: "1200px" }}>
        
        {/* Left Intro Column */}
        <div className="col-lg-6 text-white p-5 d-none d-lg-block">
          <span className="premium-badge badge-primary text-white bg-indigo-500 mb-3 px-3 py-1">ENTERPRISE EDITION</span>
          <h1 className="display-4 fw-extrabold mb-3">Modern CRM Platform</h1>
          <p className="fs-5 text-indigo-100 leading-relaxed">
            Strengthen relationships, accelerate sales, and deliver outstanding customer service using a centralized workspace with AI insights.
          </p>
          <div className="mt-5 d-flex flex-column gap-3">
            <div className="d-flex align-items-center gap-3">
              <span className="bg-white bg-opacity-10 p-3 rounded-circle">👥</span>
              <div>
                <h6 className="mb-0 fw-bold">Customer Management</h6>
                <small className="text-indigo-200">Track and nurture relationships seamlessly.</small>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <span className="bg-white bg-opacity-10 p-3 rounded-circle">⚡</span>
              <div>
                <h6 className="mb-0 fw-bold">AI Analytics & Feedbacks</h6>
                <small className="text-indigo-200">Instant sentiment classification and improvement suggestions.</small>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <span className="bg-white bg-opacity-10 p-3 rounded-circle">🛠</span>
              <div>
                <h6 className="mb-0 fw-bold">Resolution Support</h6>
                <small className="text-indigo-200">Manage and reply to complaint tickets on-the-go.</small>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="col-lg-5 col-md-8 col-sm-10 d-flex justify-content-center">
          <div
            className="premium-card p-5 shadow-2xl bg-white bg-opacity-95"
            style={{
              width: "100%",
              maxWidth: "480px",
              borderRadius: "24px",
              backdropFilter: "blur(8px)",
            }}
          >
            <div className="text-center mb-4">
              <img
                src="https://cdn-icons-png.flaticon.com/512/9068/9068671.png"
                width="80"
                alt="logo"
                className="mb-3"
              />
              <h2 className="fw-extrabold text-gray-900">Welcome Back</h2>
              <p className="text-muted small">Sign in to manage your customer account</p>
            </div>

            <div className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold text-gray-700">Username</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><FaUser className="text-muted" /></span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter username (min. 8 chars)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="form-label fw-semibold text-gray-700">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><FaEnvelope className="text-muted" /></span>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="form-label fw-semibold text-gray-700">Phone Number</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><FaPhone className="text-muted" /></span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="form-label fw-semibold text-gray-700">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light"><FaLock className="text-muted" /></span>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mt-2 small">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="rememberMe" />
                  <label className="form-check-label text-muted" htmlFor="rememberMe">Remember Me</label>
                </div>
                <a href="/" className="text-indigo-600 fw-semibold text-decoration-none">Forgot Password?</a>
              </div>

              <button
                className="premium-btn premium-btn-primary w-100 justify-content-center py-2.5 mt-3"
                onClick={handleLogin}
              >
                <FaSignInAlt /> Login
              </button>

              <button
                className="premium-btn premium-btn-secondary w-100 justify-content-center py-2.5"
                onClick={() => navigate("/signup")}
              >
                <FaUserPlus /> Create Account
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;