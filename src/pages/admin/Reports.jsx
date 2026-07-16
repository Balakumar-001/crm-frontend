import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { FaChartLine, FaFileDownload } from "react-icons/fa";

function Reports() {
  const [customers, setCustomers] = useState([]);
  const [leads, setLeads] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, leadRes, ordRes] = await Promise.all([
          axios.get("http://localhost:8080/api/customers"),
          axios.get("http://localhost:8080/api/leads"),
          axios.get("http://localhost:8080/api/orders")
        ]);
        setCustomers(custRes.data);
        setLeads(leadRes.data);
        setOrders(ordRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching report data", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalCustomers = customers.length;
  const totalLeads = leads.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.price, 0);

  // Status breakdowns
  const newLeads = leads.filter(l => l.status === "New").length;
  const qualifiedLeads = leads.filter(l => l.status === "Qualified").length;
  const convertedLeads = leads.filter(l => l.status === "Converted").length;

  const processingOrders = orders.filter(o => o.status === "Processing").length;
  const shippedOrders = orders.filter(o => o.status === "Shipped").length;
  const deliveredOrders = orders.filter(o => o.status === "Delivered").length;

  const exportPdf = () => {
    window.print();
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">Reports & Analytics</h1>
              <p className="text-muted">Live summaries of customer database growth, total revenue pipelines, and lead pipelines.</p>
            </div>
            <button className="premium-btn premium-btn-primary" onClick={exportPdf}>
              <FaFileDownload /> Export / Print Summary
            </button>
          </div>

          {loading ? (
            <div className="text-center py-5 text-muted">Loading live report matrices...</div>
          ) : (
            <>
              <div className="row g-4 mb-4">
                <div className="col-md-4">
                  <div className="premium-card bg-white border-start border-4 border-indigo-500 shadow-sm text-center">
                    <span className="text-muted small uppercase fw-bold d-block mb-1">Total Active Customers</span>
                    <h2 className="fw-extrabold text-indigo-900 mb-0">{totalCustomers}</h2>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="premium-card bg-white border-start border-4 border-emerald-500 shadow-sm text-center">
                    <span className="text-success small uppercase fw-bold d-block mb-1">Total Gross Revenue</span>
                    <h2 className="fw-extrabold text-success mb-0">₹{totalRevenue.toLocaleString()}</h2>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="premium-card bg-white border-start border-4 border-rose-500 shadow-sm text-center">
                    <span className="text-rose-500 small uppercase fw-bold d-block mb-1">Total Leads Registered</span>
                    <h2 className="fw-extrabold text-rose-900 mb-0">{totalLeads}</h2>
                  </div>
                </div>
              </div>

              {/* Dynamic summary breakdown table */}
              <div className="premium-card bg-white shadow-sm mb-4">
                <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
                  <FaChartLine className="text-primary" />
                  <h4 className="fw-bold mb-0">Executive Pipeline Summary</h4>
                </div>

                <div className="row g-4">
                  <div className="col-md-6">
                    <h6 className="fw-bold text-muted mb-2 uppercase small">Lead Status Breakdown</h6>
                    <div className="premium-table-container mb-3">
                      <table className="premium-table">
                        <tbody>
                          <tr>
                            <td className="fw-bold">New Leads (Registered Users)</td>
                            <td><span className="premium-badge badge-warning">{newLeads}</span></td>
                          </tr>
                          <tr>
                            <td className="fw-bold">Qualified Leads (Users with Orders)</td>
                            <td><span className="premium-badge badge-primary">{qualifiedLeads}</span></td>
                          </tr>
                          <tr>
                            <td className="fw-bold">Converted Leads (Delivered Orders)</td>
                            <td><span className="premium-badge badge-success">{convertedLeads}</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <h6 className="fw-bold text-muted mb-2 uppercase small">Orders Status Breakdown</h6>
                    <div className="premium-table-container mb-3">
                      <table className="premium-table">
                        <tbody>
                          <tr>
                            <td className="fw-bold">Processing Payments / Orders</td>
                            <td><span className="premium-badge badge-warning">{processingOrders}</span></td>
                          </tr>
                          <tr>
                            <td className="fw-bold">Shipped Orders</td>
                            <td><span className="premium-badge badge-primary">{shippedOrders}</span></td>
                          </tr>
                          <tr>
                            <td className="fw-bold">Delivered Products</td>
                            <td><span className="premium-badge badge-success">{deliveredOrders}</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;