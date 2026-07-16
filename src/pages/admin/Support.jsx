import React from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { FaTicketAlt, FaUserCircle } from "react-icons/fa";

function Support() {
  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">Customer Support Center</h1>
              <p className="text-muted">Monitor resolution workflows and manage customer service SLA logs.</p>
            </div>
          </div>

          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-danger shadow-sm text-center">
                <span className="text-danger small uppercase fw-bold d-block mb-1">Open Tickets</span>
                <h2 className="fw-extrabold text-danger mb-0">8</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-warning shadow-sm text-center">
                <span className="text-warning small uppercase fw-bold d-block mb-1">Pending Tickets</span>
                <h2 className="fw-extrabold text-warning mb-0">5</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-success shadow-sm text-center">
                <span className="text-success small uppercase fw-bold d-block mb-1">Resolved Tickets</span>
                <h2 className="fw-extrabold text-success mb-0">25</h2>
              </div>
            </div>
          </div>

          <div className="premium-card bg-white shadow-sm">
            <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
              <FaTicketAlt className="text-primary" />
              <h4 className="fw-bold mb-0">Recent Support Requests</h4>
            </div>

            <div className="premium-table-container">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th>Customer Contact</th>
                    <th>Issue Subject</th>
                    <th>Ticket Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <FaUserCircle size={20} className="text-secondary" />
                        <span className="fw-bold">John Doe</span>
                      </div>
                    </td>
                    <td>Invoice & Payment Failed</td>
                    <td><span className="premium-badge badge-danger">Open</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <FaUserCircle size={20} className="text-secondary" />
                        <span className="fw-bold">David Smith</span>
                      </div>
                    </td>
                    <td>Delivery Delay on Order #1002</td>
                    <td><span className="premium-badge badge-success">Resolved</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Support;