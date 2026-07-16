import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import Swal from "sweetalert2";
import { FaSave, FaUndo, FaUser } from "react-icons/fa";

function EditProfile() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [membership, setMembership] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone);
      setMembership(user.membership);
    }
  }, []);

  const handleSave = () => {
    const updatedUser = {
      name,
      email,
      phone,
      membership
    };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    localStorage.setItem("username", name);
    Swal.fire("Saved", "Profile Updated Successfully!", "success");
    navigate("/user-profile");
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container-fluid p-4 fade-in-page">
          <h2 className="fw-bold mb-4"><FaUser className="me-2 text-primary" /> Edit Profile</h2>
          
          <div className="premium-card bg-white shadow-sm p-4">
            <h4 className="fw-bold mb-4 border-bottom pb-2">Update Account Details</h4>
            
            <div className="d-flex flex-column gap-3 mb-4">
              <div>
                <label className="form-label small text-muted">Name</label>
                <input
                  className="premium-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="form-label small text-muted">Email Address</label>
                <input
                  className="premium-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="form-label small text-muted">Phone Number</label>
                <input
                  className="premium-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div>
                <label className="form-label small text-muted">Membership Tier (Read-Only)</label>
                <input
                  className="premium-input bg-light"
                  value={membership}
                  readOnly
                />
              </div>
            </div>

            <div className="text-end">
              <button className="premium-btn premium-btn-secondary me-3" onClick={() => navigate("/user-profile")}>
                <FaUndo /> Cancel
              </button>
              <button className="premium-btn premium-btn-primary" onClick={handleSave}>
                <FaSave /> Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProfile;