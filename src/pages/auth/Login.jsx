import { useNavigate } from "react-router-dom";
import { useState } from "react";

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
      alert("Username must contain at least 8 characters.");
      return;
    }

    if (email.trim() === "") {
      alert("Please enter your email.");
      return;
    }

    if (phone.trim() === "") {
      alert("Please enter your phone number.");
      return;
    }

    if (!validatePassword(password)) {
      alert(
        "Password must contain:\n\n" +
        "• Minimum 8 characters\n" +
        "• One uppercase letter\n" +
        "• One lowercase letter\n" +
        "• One number\n" +
        "• One special character"
      );
      return;
    }

    // Logged-in User
    const user = {
      id: 1,
      name: username,
      email: email,
      phone: phone,
      membership: "Premium",
    };

    // Save User Details
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("username", username);
    localStorage.setItem("userId", "1");
    localStorage.setItem("role", "user");

    console.log("Username saved:", localStorage.getItem("username"));

    alert("Login Successful!");

    navigate("/user-dashboard");
  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right,#4f46e5,#9333ea)",
      }}
    >
      <div className="row vh-100">

        {/* Left Section */}
        <div className="col-md-7 d-flex flex-column justify-content-center text-white px-5">

          <h1 className="display-3 fw-bold">
            CRM System
          </h1>

          <h3 className="mt-3">
            Customer Relationship Management
          </h3>

          <p className="mt-4 fs-5">
            Manage customers, sales, leads, reports and support all in one place.
          </p>

          <div className="mt-5">
            <h5>✔ Customer Management</h5>
            <h5>✔ Lead Tracking</h5>
            <h5>✔ Sales Analytics</h5>
            <h5>✔ Support Tickets</h5>
          </div>

        </div>

        {/* Right Section */}
        <div className="col-md-5 d-flex justify-content-center align-items-center">

          <div
            className="card shadow-lg p-5"
            style={{
              width: "450px",
              borderRadius: "25px",
              background: "rgba(255,255,255,0.95)"
            }}
          >

            <div className="text-center">

              <img
                src="https://cdn-icons-png.flaticon.com/512/9068/9068671.png"
                width="90"
                alt="logo"
              />

              <h2 className="mt-3 fw-bold">
                Welcome Back
              </h2>

              <p className="text-muted">
                Sign in to continue
              </p>

            </div>

            <div className="mt-4">

              <label className="form-label">
                Username
              </label>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label className="form-label">
                Phone Number
              </label>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control mb-2"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <small className="text-muted">
                Username must contain at least 8 characters.
                <br />
                Password must contain uppercase, lowercase, number and special character.
              </small>

              <div className="d-flex justify-content-between mt-3">

                <div>
                  <input type="checkbox" /> Remember Me
                </div>

                <a href="/" className="text-decoration-none">
                  Forgot Password?
                </a>

              </div>

              <button
                className="btn btn-primary w-100 mt-4"
                style={{ borderRadius: "15px" }}
                onClick={handleLogin}
              >
                Login
              </button>

              <button
                className="btn btn-outline-dark w-100 mt-3"
                style={{ borderRadius: "15px" }}
                onClick={() => navigate("/signup")}
              >
                Create Account
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Login;