import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Swal from "sweetalert2";
import { FaExclamationTriangle, FaReply } from "react-icons/fa";

function Complaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/complaints");
      setComplaints(response.data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    }
  };

  const handleReplyChange = (id, value) => {
    setComplaints(
      complaints.map((c) =>
        c.complaintId === id ? { ...c, adminReply: value } : c
      )
    );
  };

  const saveReply = async (complaint) => {
    if (!complaint.adminReply || !complaint.adminReply.trim()) {
      Swal.fire("Warning", "Please enter a reply before resolving.", "warning");
      return;
    }
    try {
      await axios.put(
        `http://localhost:8080/api/complaints/${complaint.complaintId}`,
        {
          ...complaint,
          status: "Resolved",
        }
      );
      Swal.fire("Success", "Reply Sent & Ticket Resolved Successfully", "success");
      fetchComplaints();
    } catch (error) {
      console.error("Error saving reply:", error);
      Swal.fire("Error", "Failed to resolve complaint.", "error");
    }
  };

  const getPriorityBadge = (priority) => {
    if (priority === "High") return <span className="premium-badge badge-danger">High</span>;
    if (priority === "Medium") return <span className="premium-badge badge-warning">Medium</span>;
    return <span className="premium-badge badge-primary">Low</span>;
  };

  const getStatusBadge = (status) => {
    if (status === "Resolved") return <span className="premium-badge badge-success">Resolved</span>;
    return <span className="premium-badge badge-warning">Pending</span>;
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">Customer Complaints</h1>
              <p className="text-muted">Review support tickets, assign resolutions, and respond to feedback.</p>
            </div>
          </div>

          <div className="premium-card bg-white shadow-sm mb-4">
            <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
              <FaExclamationTriangle className="text-danger" />
              <h4 className="fw-bold mb-0">Active Support Tickets</h4>
            </div>

            <div className="premium-table-container">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>Customer Name</th>
                    <th>Subject</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Resolution Reply</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="text-center py-5 text-muted">
                        No customer complaints reported yet.
                      </td>
                    </tr>
                  ) : (
                    complaints.map((c) => (
                      <tr key={c.complaintId}>
                        <td>#{c.complaintId}</td>
                        <td className="fw-bold">{c.userName}</td>
                        <td>{c.subject}</td>
                        <td>{c.category}</td>
                        <td>{getPriorityBadge(c.priority)}</td>
                        <td>
                          <div className="text-wrap" style={{ maxWidth: "200px", fontSize: "13px" }}>
                            {c.description}
                          </div>
                        </td>
                        <td>{getStatusBadge(c.status)}</td>
                        <td>
                          <textarea
                            className="premium-input bg-light"
                            rows="2"
                            style={{ fontSize: "13px", minWidth: "150px" }}
                            placeholder="Write resolution..."
                            value={c.adminReply || ""}
                            onChange={(e) => handleReplyChange(c.complaintId, e.target.value)}
                          />
                        </td>
                        <td className="text-end">
                          <button
                            className="premium-btn premium-btn-primary btn-sm px-3 py-2"
                            onClick={() => saveReply(c)}
                            title="Resolve Ticket"
                          >
                            <FaReply className="me-1" /> Send
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Complaints;