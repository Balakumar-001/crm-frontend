import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { FaEnvelope, FaKey, FaPaperPlane, FaCheckCircle, FaArrowLeft } from "react-icons/fa";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = () => {
    if (!email) {
      Swal.fire("Warning", "Please enter a valid email address.", "warning");
      return;
    }
    setLoading(true);
    axios
      .post(`http://localhost:8080/api/sendOtp?email=${email}`)
      .then(() => {
        setLoading(false);
        Swal.fire("OTP Sent", "OTP Sent Successfully to " + email, "success");
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
        Swal.fire("Error", "Failed to send OTP. Please verify email or connection.", "error");
      });
  };

  const verifyOtp = () => {
    if (!email || !otp) {
      Swal.fire("Warning", "Please fill in both Email and OTP fields.", "warning");
      return;
    }
    axios
      .post(`http://localhost:8080/api/verifyOtp?email=${email}&otp=${otp}`)
      .then((response) => {
        if (response.data === "Verified Successfully") {
          Swal.fire("Verified", "Email Verified Successfully!", "success");
          localStorage.setItem("role", "user");
          // Save default session properties
          const user = {
            id: 1,
            name: email.split("@")[0],
            email: email,
            phone: "",
            membership: "Standard",
          };

          axios.post("http://localhost:8080/api/leads/register", {
            name: user.name,
            email: user.email,
            phone: user.phone
          })
          .then((res) => {
            if (res.data && res.data.id) {
              user.id = res.data.id;
            }
            localStorage.setItem("user", JSON.stringify(user));
            localStorage.setItem("username", user.name);
            localStorage.setItem("userId", String(user.id));
            navigate("/user-dashboard");
          })
          .catch((err) => {
            console.error(err);
            localStorage.setItem("user", JSON.stringify(user));
            localStorage.setItem("username", user.name);
            localStorage.setItem("userId", "1");
            navigate("/user-dashboard");
          });
        } else {
          Swal.fire("Invalid OTP", "The OTP entered is incorrect.", "error");
        }
      })
      .catch((error) => {
        console.log(error);
        Swal.fire("Verification Failed", "System verification encountered an error.", "error");
      });
  };

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)",
      }}
    >
      <div className="card shadow-2xl p-5 fade-in-page text-dark bg-white" style={{ width: "450px", borderRadius: "24px" }}>
        
        <button
          className="btn btn-link text-indigo-600 p-0 mb-4 d-flex align-items-center gap-2 text-decoration-none"
          onClick={() => navigate("/login")}
        >
          <FaArrowLeft /> Back to Login
        </button>

        <div className="text-center mb-4">
          <div className="bg-indigo-100 text-indigo-600 rounded-circle d-inline-flex p-3 mb-3">
            <FaEnvelope size={30} />
          </div>
          <h2 className="fw-extrabold text-gray-900">Create Account</h2>
          <p className="text-muted small">Verify your email address using OTP authentication</p>
        </div>

        <div className="d-flex flex-column gap-3">
          <div>
            <label className="form-label fw-semibold text-gray-700">Email Address</label>
            <div className="input-group mb-2">
              <span className="input-group-text"><FaEnvelope className="text-muted" /></span>
              <input
                type="email"
                className="form-control"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button
              className="premium-btn premium-btn-primary w-100 justify-content-center"
              onClick={sendOtp}
              disabled={loading}
            >
              <FaPaperPlane /> {loading ? "Sending..." : "Send OTP Verification"}
            </button>
          </div>

          <hr className="my-2" />

          <div>
            <label className="form-label fw-semibold text-gray-700">Enter OTP Code</label>
            <div className="input-group mb-3">
              <span className="input-group-text"><FaKey className="text-muted" /></span>
              <input
                type="text"
                className="form-control"
                placeholder="6-digit verification code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <button
              className="premium-btn premium-btn-secondary bg-success text-white w-100 justify-content-center"
              onClick={verifyOtp}
              style={{ border: "none" }}
            >
              <FaCheckCircle /> Verify & Continue
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;
