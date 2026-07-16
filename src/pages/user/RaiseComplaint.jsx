import React, { useState } from "react";
import axios from "axios";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import Swal from "sweetalert2";
import { getTranslation } from "../../utils/translate";

function RaiseComplaint() {
  const t = getTranslation();
  const [form, setForm] = useState({
    subject: "",
    category: "",
    priority: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let userEmail = "";
    try {
      const u = JSON.parse(localStorage.getItem("user"));
      if (u && u.email) {
        userEmail = u.email;
      }
    } catch (err) {
      console.error(err);
    }

    const complaint = {
      userId: 1,
      userName: localStorage.getItem("username") || "Customer User",
      userEmail: userEmail,
      subject: form.subject,
      category: form.category,
      priority: form.priority,
      description: form.description,
      status: "Pending"
    };

    try {
      await axios.post("http://localhost:8080/api/complaints", complaint);
      Swal.fire("Success", "Complaint Ticket Submitted Successfully!", "success");
      setForm({
        subject: "",
        category: "",
        priority: "",
        description: "",
      });
    } catch (error) {
      console.log(error);
      Swal.fire("Error", "Failed to submit complaint.", "error");
    }
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container py-5 fade-in-page">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="premium-card bg-white p-5 shadow-lg">
                <div className="text-center mb-4">
                  <span className="premium-badge badge-danger mb-2">{t.supportTicket.toUpperCase()}</span>
                  <h1 className="fw-extrabold text-indigo-900">{t.raiseComplaintTitle}</h1>
                  <p className="text-muted">
                    {t.complaintSubtext}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                  <div>
                    <label className="form-label fw-bold">{t.subject}</label>
                    <input
                      type="text"
                      className="premium-input"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Brief summary of the issue"
                      required
                    />
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">{t.category}</label>
                      <select
                        className="form-select bg-light"
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        style={{ height: "45px" }}
                        required
                      >
                        <option value="">Select Category</option>
                        <option value="Product">Product</option>
                        <option value="Delivery">Delivery</option>
                        <option value="Payment">Payment</option>
                        <option value="Service">Service</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">{t.priority}</label>
                      <select
                        className="form-select bg-light"
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                        style={{ height: "45px" }}
                        required
                      >
                        <option value="">Select Priority</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="form-label fw-bold">{t.detailedDescription}</label>
                    <textarea
                      className="premium-input"
                      rows="5"
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Please details steps to reproduce or explain in detail..."
                      required
                    />
                  </div>

                  <div className="text-center mt-4">
                    <button type="submit" className="premium-btn premium-btn-danger px-5 py-3">
                      {t.submitTicket}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RaiseComplaint;