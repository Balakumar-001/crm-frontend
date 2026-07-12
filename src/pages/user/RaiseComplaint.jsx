import { useState } from "react";
import axios from "axios";

function RaiseComplaint() {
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

    const complaint = {
      userId: 1,
      userName: localStorage.getItem("username") || "Balakumar",
      subject: form.subject,
      category: form.category,
      priority: form.priority,
      description: form.description,
    };

    try {
      await axios.post(
        "http://localhost:8080/api/complaints",
        complaint
      );

      alert("Complaint Submitted Successfully");

      setForm({
        subject: "",
        category: "",
        priority: "",
        description: "",
      });

    } catch (error) {
      console.log(error);
      alert("Failed to submit complaint");
    }
  };

  return (
    <div className="container mt-4">

      <div className="card shadow p-4">

        <h2 className="mb-4">Raise Complaint</h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Subject</label>

            <input
              type="text"
              className="form-control"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>

            <select
              className="form-control"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Product">Product</option>
              <option value="Delivery">Delivery</option>
              <option value="Payment">Payment</option>
              <option value="Service">Service</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Priority</label>

            <select
              className="form-control"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              required
            >
              <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>

            <textarea
              className="form-control"
              rows="5"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
          >
            Submit Complaint
          </button>

        </form>

      </div>

    </div>
  );
}

export default RaiseComplaint;