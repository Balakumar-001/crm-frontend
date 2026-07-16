import React, { useEffect, useState } from "react";
import axios from "axios";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import { FaExclamationCircle } from "react-icons/fa";
import { getTranslation } from "../../utils/translate";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const t = getTranslation();

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/complaints");
      // Filter complaints to show only current user's (simulated by userId = 1)
      const userComplaints = response.data.filter((c) => c.userId === 1);
      setComplaints(userComplaints);
    } catch (error) {
      console.log(error);
    }
  };

  const getPriorityBadge = (prio) => {
    if (!prio) return null;
    const p = prio.toLowerCase();
    if (p === "high") return <span className="premium-badge badge-danger">High</span>;
    if (p === "medium") return <span className="premium-badge badge-warning">Medium</span>;
    return <span className="premium-badge badge-primary">Low</span>;
  };

  const getStatusBadge = (status) => {
    if (!status) return null;
    const s = status.toLowerCase();
    if (s === "resolved") return <span className="premium-badge badge-success">{t.resolved}</span>;
    return <span className="premium-badge badge-warning">{t.pending}</span>;
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">{t.mySupportTickets}</h1>
              <p className="text-muted">{t.myComplaintsSubtext}</p>
            </div>
          </div>

          <div className="premium-card bg-white shadow-sm">
            <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
              <FaExclamationCircle className="text-indigo-600" />
              <h4 className="fw-bold mb-0">{t.submittedComplaints}</h4>
            </div>

            <div className="premium-table-container">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th>{t.subject}</th>
                    <th>{t.category}</th>
                    <th>{t.priority}</th>
                    <th>{t.status}</th>
                    <th>{t.adminReply}</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.length > 0 ? (
                    complaints.map((c) => (
                      <tr key={c.complaintId}>
                        <td className="fw-bold">{c.subject}</td>
                        <td>{c.category}</td>
                        <td>{getPriorityBadge(c.priority)}</td>
                        <td>{getStatusBadge(c.status)}</td>
                        <td>
                          {c.adminReply ? (
                            <span className="text-success">{c.adminReply}</span>
                          ) : (
                            <span className="text-muted italic">Awaiting response</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-5 text-muted">
                        You have not raised any complaint tickets.
                      </td>
                    </tr>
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

export default MyComplaints;