import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import axios from "axios";
import Swal from "sweetalert2";
import { FaTrash, FaEye, FaSearch, FaFilter, FaStar, FaSmile, FaMeh, FaFrown, FaCheck } from "react-icons/fa";

function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("Newest");
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  
  // States for updating reply and status
  const [replyText, setReplyText] = useState("");
  const [statusVal, setStatusVal] = useState("Pending");

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/feedbacks");
      setFeedbacks(response.data);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    }
  };

  const handleOpenDetails = (f) => {
    setSelectedFeedback(f);
    setReplyText(f.adminReply || "");
    setStatusVal(f.status || "Pending");
  };

  const handleSaveReply = async () => {
    if (!selectedFeedback) return;
    try {
      const payload = {
        status: statusVal,
        adminReply: replyText,
      };
      await axios.put(`http://localhost:8080/api/feedbacks/${selectedFeedback.id}`, payload);
      Swal.fire("Saved", "Status and Reply updated successfully!", "success");
      setSelectedFeedback(null);
      fetchFeedbacks();
    } catch (error) {
      console.error("Error saving reply:", error);
      Swal.fire("Error", "Failed to update reply.", "error");
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This feedback submission will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:8080/api/feedbacks/${id}`);
          Swal.fire("Deleted!", "The feedback has been deleted.", "success");
          fetchFeedbacks();
        } catch (error) {
          console.error("Error deleting feedback:", error);
          Swal.fire("Failed!", "Error deleting the feedback.", "error");
        }
      }
    });
  };

  // Calculations for stats
  const totalCount = feedbacks.length;
  const positiveCount = feedbacks.filter((f) => f.sentiment === "Positive").length;
  const neutralCount = feedbacks.filter((f) => f.sentiment === "Neutral").length;
  const negativeCount = feedbacks.filter((f) => f.sentiment === "Negative").length;

  const filteredFeedbacks = feedbacks
    .filter((f) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        (f.customerName && f.customerName.toLowerCase().includes(term)) ||
        (f.customerEmail && f.customerEmail.toLowerCase().includes(term)) ||
        (f.feedbackText && f.feedbackText.toLowerCase().includes(term));
      
      const matchesSentiment = sentimentFilter === "All" || f.sentiment === sentimentFilter;
      
      return matchesSearch && matchesSentiment;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return sortOrder === "Newest" ? dateB - dateA : dateA - dateB;
    });

  const getSentimentBadge = (sentiment) => {
    if (sentiment === "Positive") return <span className="premium-badge badge-success"><FaSmile className="me-1" /> Positive</span>;
    if (sentiment === "Negative") return <span className="premium-badge badge-danger"><FaFrown className="me-1" /> Negative</span>;
    return <span className="premium-badge badge-warning"><FaMeh className="me-1" /> Neutral</span>;
  };

  const getStatusBadge = (status) => {
    if (status === "Resolved") return <span className="premium-badge badge-success">Resolved</span>;
    if (status === "Reviewed") return <span className="premium-badge badge-primary">Reviewed</span>;
    return <span className="premium-badge badge-warning">Pending</span>;
  };

  return (
    <div className="d-flex bg-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1">
        <Navbar />
        <div className="container py-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">AI Feedback Dashboard</h1>
              <p className="text-muted">Real-time analysis, classification, status tracking, and improvements from customers.</p>
            </div>
          </div>

          {/* Quick Analytics Cards */}
          <div className="row g-4 mb-4">
            <div className="col-md-3">
              <div className="premium-card bg-white p-3 text-center border-start border-4 border-primary">
                <span className="text-muted fw-bold small uppercase d-block mb-1">Total Submissions</span>
                <h2 className="fw-extrabold mb-0">{totalCount}</h2>
              </div>
            </div>
            <div className="col-md-3">
              <div className="premium-card bg-white p-3 text-center border-start border-4 border-success">
                <span className="text-success fw-bold small uppercase d-block mb-1">Positive Sentiment</span>
                <h2 className="fw-extrabold text-success mb-0">{positiveCount} ({totalCount ? Math.round((positiveCount/totalCount)*100) : 0}%)</h2>
              </div>
            </div>
            <div className="col-md-3">
              <div className="premium-card bg-white p-3 text-center border-start border-4 border-warning">
                <span className="text-warning fw-bold small uppercase d-block mb-1">Neutral Sentiment</span>
                <h2 className="fw-extrabold text-warning mb-0">{neutralCount} ({totalCount ? Math.round((neutralCount/totalCount)*100) : 0}%)</h2>
              </div>
            </div>
            <div className="col-md-3">
              <div className="premium-card bg-white p-3 text-center border-start border-4 border-danger">
                <span className="text-danger fw-bold small uppercase d-block mb-1">Negative Sentiment</span>
                <h2 className="fw-extrabold text-danger mb-0">{negativeCount} ({totalCount ? Math.round((negativeCount/totalCount)*100) : 0}%)</h2>
              </div>
            </div>
          </div>

          {/* Filters & Search Panel */}
          <div className="premium-card bg-white mb-4 p-3 shadow-sm">
            <div className="row g-3 align-items-center">
              <div className="col-md-4">
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <FaSearch className="text-muted" />
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0 bg-light"
                    placeholder="Search name, email, or content..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <div className="d-flex align-items-center gap-2">
                  <FaFilter className="text-muted" />
                  <select
                    className="form-select bg-light"
                    value={sentimentFilter}
                    onChange={(e) => setSentimentFilter(e.target.value)}
                  >
                    <option value="All">All Sentiments</option>
                    <option value="Positive">Positive</option>
                    <option value="Neutral">Neutral</option>
                    <option value="Negative">Negative</option>
                  </select>
                </div>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select bg-light"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="Newest">Newest First</option>
                  <option value="Oldest">Oldest First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="premium-table-container">
            <table className="premium-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Rating</th>
                  <th>Feedback Text</th>
                  <th>Sentiment</th>
                  <th>Status</th>
                  <th>Admin Reply</th>
                  <th>Submitted At</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFeedbacks.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-5 text-muted">
                      No feedback submissions found.
                    </td>
                  </tr>
                ) : (
                  filteredFeedbacks.map((f) => (
                    <tr key={f.id}>
                      <td>
                        <div className="fw-bold">{f.customerName}</div>
                        <div className="small text-muted">{f.customerEmail}</div>
                      </td>
                      <td>
                        <div className="text-warning">
                          {[...Array(5)].map((star, i) => (
                            <FaStar key={i} color={i < f.rating ? "#ffc107" : "#e4e5e9"} />
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="text-truncate" style={{ maxWidth: "180px" }}>
                          {f.feedbackText}
                        </div>
                      </td>
                      <td>{getSentimentBadge(f.sentiment)}</td>
                      <td>{getStatusBadge(f.status)}</td>
                      <td>
                        <div className="text-truncate text-success" style={{ maxWidth: "120px" }}>
                          {f.adminReply || <span className="text-muted italic">None</span>}
                        </div>
                      </td>
                      <td>{new Date(f.createdAt).toLocaleString()}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => handleOpenDetails(f)}
                          title="View Details & Reply"
                        >
                          <FaEye />
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(f.id)}
                          title="Delete Feedback"
                        >
                          <FaTrash />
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

      {/* Details & Reply Modal */}
      {selectedFeedback && (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg" style={{ borderRadius: "16px" }}>
              <div className="modal-header border-bottom pb-3">
                <h4 className="fw-bold mb-0">Feedback & AI Analysis Evaluation</h4>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedFeedback(null)}
                ></button>
              </div>
              <div className="modal-body py-4">
                <div className="row g-4">
                  {/* Left Side: Feedback Info */}
                  <div className="col-lg-5 border-end">
                    <h5 className="fw-semibold text-primary mb-3">Customer Feedback Details</h5>
                    <p className="mb-2"><strong>Name:</strong> {selectedFeedback.customerName}</p>
                    <p className="mb-2"><strong>Email:</strong> {selectedFeedback.customerEmail}</p>
                    <p className="mb-2"><strong>Date:</strong> {new Date(selectedFeedback.createdAt).toLocaleString()}</p>
                    <div className="mb-3">
                      <strong>Rating:</strong>
                      <div className="text-warning mt-1">
                        {[...Array(5)].map((star, i) => (
                          <FaStar key={i} color={i < selectedFeedback.rating ? "#ffc107" : "#e4e5e9"} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <strong>Feedback Message:</strong>
                      <p className="bg-light p-3 rounded mt-2 border text-dark" style={{ whiteSpace: "pre-wrap" }}>
                        {selectedFeedback.feedbackText}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-top">
                      <h5 className="fw-semibold text-primary mb-3">Action Resolution</h5>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Feedback Status</label>
                        <select
                          className="form-select"
                          value={statusVal}
                          onChange={(e) => setStatusVal(e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Reviewed">Reviewed</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Admin Reply</label>
                        <textarea
                          className="form-control"
                          rows="3"
                          placeholder="Type your response to the customer..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Side: AI Evaluation */}
                  <div className="col-lg-7">
                    <h5 className="fw-semibold text-primary mb-3">AI Engine Analysis Summary</h5>
                    <div className="mb-3">
                      <strong>Sentiment Tag:</strong>
                      <div className="mt-1">{getSentimentBadge(selectedFeedback.sentiment)}</div>
                    </div>
                    <div className="mb-4">
                      <strong>AI Explanation:</strong>
                      <p className="bg-light p-3 rounded mt-1 border text-dark">
                        {selectedFeedback.aiReview}
                      </p>
                    </div>

                    <h5 className="fw-semibold text-success mb-3">Suggested Improvements Summary</h5>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded border h-100 text-dark">
                          <strong>👍 What Customer Liked</strong>
                          <p className="small mt-1 mb-0">{selectedFeedback.whatLiked || "None noted."}</p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded border h-100 text-dark">
                          <strong>👎 What Customer Disliked</strong>
                          <p className="small mt-1 mb-0">{selectedFeedback.whatDisliked || "None noted."}</p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded border h-100 text-dark">
                          <strong>⚠️ Areas Needing Improvement</strong>
                          <p className="small mt-1 mb-0">{selectedFeedback.areasNeedingImprovement || "None noted."}</p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-3 bg-light rounded border h-100 text-dark">
                          <strong>💡 Recommendations for Satisfaction</strong>
                          <p className="small mt-1 mb-0">{selectedFeedback.recommendations || "None noted."}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer border-top pt-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedFeedback(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-success px-4"
                  onClick={handleSaveReply}
                >
                  <FaCheck className="me-1" /> Save Reply & Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminFeedback;
