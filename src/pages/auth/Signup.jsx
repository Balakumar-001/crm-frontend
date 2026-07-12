import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const sendOtp = () => {

    axios
      .post(`http://localhost:8080/api/sendOtp?email=${email}`)
      .then(() => {

        alert("OTP Sent Successfully!");

      })
      .catch((error) => {

        console.log(error);

        alert("Failed to send OTP!");

      });

  };

  const verifyOtp = () => {

    axios
      .post(
        `http://localhost:8080/api/verifyOtp?email=${email}&otp=${otp}`
      )
      .then((response) => {

        if (response.data === "Verified Successfully") {

          alert("Email Verified Successfully!");

          localStorage.setItem("role", "user");

          navigate("/user-dashboard");

        }
        else {

          alert("Invalid OTP!");

        }

      })
      .catch((error) => {

        console.log(error);

        alert("Verification Failed!");

      });

  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-5">

        <h2 className="mb-4">
          Create Account
        </h2>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          className="btn btn-primary mb-4"
          onClick={sendOtp}
        >
          Send OTP
        </button>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={verifyOtp}
        >
          Verify OTP
        </button>

      </div>

    </div>

  );
}

export default Signup;
