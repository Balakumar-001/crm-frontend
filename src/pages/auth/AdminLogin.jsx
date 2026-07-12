import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AdminLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (
      email === "admin@gmail.com" &&
      password === "admin123"
    ) {

      localStorage.setItem("role", "admin");

      navigate("/dashboard");

    } else {

      alert("Invalid Admin Email or Password");

    }

  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #141e30, #243b55)"
      }}
    >
      <div
        className="card shadow-lg p-5"
        style={{
          width: "450px",
          borderRadius: "20px"
        }}
      >

        <h1 className="text-center text-danger">
          Admin Login
        </h1>

        <div className="mt-4">

          <label className="form-label">
            Admin Email
          </label>

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="form-label">
            Password
          </label>

          <input
            type="password"
            className="form-control mb-4"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="btn btn-danger w-100"
            onClick={handleLogin}
          >
            Login as Admin
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;