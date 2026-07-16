import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { FaUserCircle, FaBullseye } from "react-icons/fa";

function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = () => {
    axios
      .get("http://localhost:8080/api/leads")
      .then((res) => {
        setLeads(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const newLeadsCount = leads.filter(l => l.status && l.status.toLowerCase() === "new").length;
  const qualifiedLeadsCount = leads.filter(l => l.status && l.status.toLowerCase() === "qualified").length;
  const convertedLeadsCount = leads.filter(l => l.status && l.status.toLowerCase() === "converted").length;

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">Lead Pipeline</h1>
              <p className="text-muted">Monitor client conversions, qualified accounts, and lead acquisition status.</p>
            </div>
          </div>

          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-indigo-500 shadow-sm text-center">
                <span className="text-muted small uppercase fw-bold d-block mb-1">New Leads</span>
                <h2 className="fw-extrabold text-indigo-900 mb-0">{newLeadsCount}</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-emerald-500 shadow-sm text-center">
                <span className="text-success small uppercase fw-bold d-block mb-1">Qualified Leads</span>
                <h2 className="fw-extrabold text-success mb-0">{qualifiedLeadsCount}</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-amber-500 shadow-sm text-center">
                <span className="text-warning small uppercase fw-bold d-block mb-1">Converted Leads</span>
                <h2 className="fw-extrabold text-warning mb-0">{convertedLeadsCount}</h2>
              </div>
            </div>
          </div>

          <div className="premium-card bg-white shadow-sm">
            <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
              <FaBullseye className="text-primary" />
              <h4 className="fw-bold mb-0">Recent Leads</h4>
            </div>

            {loading ? (
              <div className="text-center py-4 text-muted">Loading leads pipeline...</div>
            ) : leads.length === 0 ? (
              <div className="text-center py-4 text-muted">No leads registered in the pipeline yet.</div>
            ) : (
              <div className="premium-table-container">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Lead Contact</th>
                      <th>Email Identifier</th>
                      <th>Lead Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <FaUserCircle size={20} className="text-secondary" />
                            <span className="fw-bold">{lead.name}</span>
                          </div>
                        </td>
                        <td>{lead.email}</td>
                        <td>
                          <span
                            className={`premium-badge ${
                              lead.status === "Converted"
                                ? "badge-success"
                                : lead.status === "Qualified"
                                ? "badge-primary"
                                : "badge-warning"
                            }`}
                          >
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leads;