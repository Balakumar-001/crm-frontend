import React from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { FaUserCircle, FaMapMarkerAlt, FaBriefcase, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

function Profile() {
  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <h2 className="fw-bold mb-4">Admin Profile</h2>

          <div className="row g-4">
            {/* Left Card */}
            <div className="col-md-4">
              <div className="premium-card bg-white text-center p-4 shadow-sm">
                <div className="d-inline-flex bg-indigo-50 text-indigo-600 rounded-circle p-3 mb-3">
                  <FaUserCircle size={90} />
                </div>
                <h3 className="fw-bold text-gray-900 mb-1">Admin User</h3>
                <span className="premium-badge badge-success mb-3">Active Account</span>
                <p className="text-muted small">CRM Administrator</p>
                <div className="border-top pt-3 mt-3">
                  <button className="premium-btn premium-btn-primary w-100 justify-content-center">
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div className="col-md-8">
              <div className="premium-card bg-white p-4 shadow-sm mb-4">
                <h4 className="fw-bold mb-4 border-bottom pb-2">Personal Information</h4>
                <div className="premium-table-container">
                  <table className="premium-table">
                    <tbody>
                      <tr>
                        <td className="fw-bold text-muted"><FaUserCircle className="me-1" /> Full Name</td>
                        <td className="text-dark">Admin User</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted"><FaEnvelope className="me-1" /> Email Address</td>
                        <td className="text-dark">admin@gmail.com</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted"><FaPhoneAlt className="me-1" /> Contact Phone</td>
                        <td className="text-dark">9876543210</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted"><FaBriefcase className="me-1" /> Department</td>
                        <td className="text-dark">Sales Management</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted">Experience Level</td>
                        <td className="text-dark">5 Years</td>
                      </tr>
                      <tr>
                        <td className="fw-bold text-muted"><FaMapMarkerAlt className="me-1" /> Location</td>
                        <td className="text-dark">Chennai, India</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Skills */}
              <div className="premium-card bg-white p-4 shadow-sm">
                <h4 className="fw-bold mb-3 border-bottom pb-2">Skills & Expertise</h4>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small text-muted fw-bold">Customer Management</span>
                    <span className="small text-indigo-600 fw-bold">90%</span>
                  </div>
                  <div className="progress" style={{ height: "8px" }}>
                    <div className="progress-bar bg-indigo-500" style={{ width: "90%" }}></div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small text-muted fw-bold">Sales Analysis</span>
                    <span className="small text-emerald-600 fw-bold">85%</span>
                  </div>
                  <div className="progress" style={{ height: "8px" }}>
                    <div className="progress-bar bg-emerald-500" style={{ width: "85%" }}></div>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between mb-1">
                    <span className="small text-muted fw-bold">Communication</span>
                    <span className="small text-amber-600 fw-bold">95%</span>
                  </div>
                  <div className="progress" style={{ height: "8px" }}>
                    <div className="progress-bar bg-amber-500" style={{ width: "95%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;