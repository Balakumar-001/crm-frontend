import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { FaBell } from "react-icons/fa";

function Dashboard() {
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [complaintsCount, setComplaintsCount] = useState(0);
  const [csatScore, setCsatScore] = useState(4.5);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const customersRes = await axios.get("http://localhost:8080/api/customers");
      setTotalCustomers(customersRes.data.length);
      setCustomers(customersRes.data.slice(0, 5)); // Show up to 5 customer details

      const complaintsRes = await axios.get("http://localhost:8080/api/complaints");
      setComplaintsCount(complaintsRes.data.length);

      const feedbackRes = await axios.get("http://localhost:8080/api/feedbacks");
      if (feedbackRes.data.length > 0) {
        const sum = feedbackRes.data.reduce((acc, curr) => acc + curr.rating, 0);
        setCsatScore((sum / feedbackRes.data.length).toFixed(1));
      }
    } catch (error) {
      console.error("Error loading metrics:", error);
    }
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-extrabold mb-1">Control Dashboard Overview</h1>
              <p className="text-muted">Enterprise CRM metrics, customer satisfaction statistics, and sales trends.</p>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="row g-4 mb-4">
            <div className="col-md-4 col-lg-2">
              <div className="premium-card bg-white p-3 border-start border-4 border-indigo-500 shadow-sm text-center">
                <span className="text-muted small uppercase fw-bold d-block mb-1">Total Customers</span>
                <h3 className="fw-extrabold text-indigo-900 mb-0">{totalCustomers}</h3>
              </div>
            </div>
            <div className="col-md-4 col-lg-2">
              <div className="premium-card bg-white p-3 border-start border-4 border-success shadow-sm text-center">
                <span className="text-success small uppercase fw-bold d-block mb-1">Total Sales</span>
                <h3 className="fw-extrabold text-success mb-0">₹50K</h3>
              </div>
            </div>
            <div className="col-md-4 col-lg-2">
              <div className="premium-card bg-white p-3 border-start border-4 border-info shadow-sm text-center">
                <span className="text-info small uppercase fw-bold d-block mb-1">Active Leads</span>
                <h3 className="fw-extrabold text-info mb-0">40</h3>
              </div>
            </div>
            <div className="col-md-4 col-lg-2">
              <div className="premium-card bg-white p-3 border-start border-4 border-danger shadow-sm text-center">
                <span className="text-danger small uppercase fw-bold d-block mb-1">Open Complaints</span>
                <h3 className="fw-extrabold text-danger mb-0">{complaintsCount}</h3>
              </div>
            </div>
            <div className="col-md-4 col-lg-2">
              <div className="premium-card bg-white p-3 border-start border-4 border-warning shadow-sm text-center">
                <span className="text-warning small uppercase fw-bold d-block mb-1">Pending Tickets</span>
                <h3 className="fw-extrabold text-warning mb-0">8</h3>
              </div>
            </div>
            <div className="col-md-4 col-lg-2">
              <div className="premium-card bg-white p-3 border-start border-4 border-pink-500 shadow-sm text-center">
                <span className="text-pink-600 small uppercase fw-bold d-block mb-1">CSAT Score</span>
                <h3 className="fw-extrabold text-pink-600 mb-0">{csatScore} / 5</h3>
              </div>
            </div>
          </div>

          {/* Interactive SVG Charts Section */}
          <div className="row g-4 mb-4">
            {/* Monthly Revenue Graph */}
            <div className="col-lg-8">
              <div className="premium-card bg-white shadow-sm h-100">
                <h5 className="fw-bold mb-3 border-bottom pb-2">Monthly Revenue & Customer Growth Trends</h5>
                <div className="p-3 text-center bg-light rounded border position-relative" style={{ minHeight: "220px" }}>
                  <svg viewBox="0 0 500 200" className="w-100 h-100" style={{ maxHeight: "200px" }}>
                    <defs>
                      <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="40" y1="20" x2="480" y2="20" stroke="#e2e8f0" strokeDasharray="4" />
                    <line x1="40" y1="70" x2="480" y2="70" stroke="#e2e8f0" strokeDasharray="4" />
                    <line x1="40" y1="120" x2="480" y2="120" stroke="#e2e8f0" strokeDasharray="4" />
                    <line x1="40" y1="170" x2="480" y2="170" stroke="#cbd5e1" strokeWidth="2" />
                    
                    {/* Area fill */}
                    <path d="M 40 170 L 100 120 L 180 140 L 260 80 L 340 90 L 420 50 L 480 30 L 480 170 Z" fill="url(#revenueGrad)" />
                    
                    {/* Line path */}
                    <path d="M 40 170 L 100 120 L 180 140 L 260 80 L 340 90 L 420 50 L 480 30" fill="none" stroke="#4f46e5" strokeWidth="3" />
                    
                    {/* Data dots */}
                    <circle cx="100" cy="120" r="5" fill="#4f46e5" />
                    <circle cx="180" cy="140" r="5" fill="#4f46e5" />
                    <circle cx="260" cy="80" r="5" fill="#4f46e5" />
                    <circle cx="340" cy="90" r="5" fill="#4f46e5" />
                    <circle cx="420" cy="50" r="5" fill="#4f46e5" />
                    <circle cx="480" cy="30" r="5" fill="#4f46e5" />

                    {/* Labels */}
                    <text x="100" y="190" fontSize="10" textAnchor="middle" fill="#94a3b8">Jan</text>
                    <text x="180" y="190" fontSize="10" textAnchor="middle" fill="#94a3b8">Mar</text>
                    <text x="260" y="190" fontSize="10" textAnchor="middle" fill="#94a3b8">May</text>
                    <text x="340" y="190" fontSize="10" textAnchor="middle" fill="#94a3b8">Jul</text>
                    <text x="420" y="190" fontSize="10" textAnchor="middle" fill="#94a3b8">Sep</text>
                    <text x="480" y="190" fontSize="10" textAnchor="middle" fill="#94a3b8">Nov</text>
                  </svg>
                  <span className="small text-muted d-block mt-2">Revenue Growth Rate: +18.4% (Indigo line indicates cumulative quarterly targets)</span>
                </div>
              </div>
            </div>

            {/* Sales Chart (Donut style) */}
            <div className="col-lg-4">
              <div className="premium-card bg-white shadow-sm h-100">
                <h5 className="fw-bold mb-3 border-bottom pb-2">Sales Acquisition Channels</h5>
                <div className="p-3 text-center bg-light rounded border d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "220px" }}>
                  <svg width="120" height="120" viewBox="0 0 42 42" className="donut-chart mb-3">
                    <circle className="donut-hole" cx="21" cy="21" r="15.91549430918954" fill="#f8fafc"></circle>
                    <circle className="donut-ring" cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#e2e8f0" strokeWidth="4"></circle>
                    
                    {/* Donut Segments */}
                    <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#4f46e5" strokeWidth="4" strokeDasharray="60 40" strokeDashoffset="25"></circle>
                    <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#10b981" strokeWidth="4" strokeDasharray="25 75" strokeDashoffset="65"></circle>
                    <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#f59e0b" strokeWidth="4" strokeDasharray="15 85" strokeDashoffset="90"></circle>
                  </svg>
                  <div className="w-100 text-start small">
                    <div className="d-flex justify-content-between mb-1">
                      <span>🔵 Direct Web Leads (60%)</span>
                      <span className="fw-bold">₹30K</span>
                    </div>
                    <div className="d-flex justify-content-between mb-1">
                      <span>🟢 Organic Search (25%)</span>
                      <span className="fw-bold">₹12.5K</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>🟡 Social Media Referral (15%)</span>
                      <span className="fw-bold">₹7.5K</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Details Table */}
          <div className="premium-card bg-white shadow-sm mb-4">
            <h4 className="fw-bold mb-3 border-bottom pb-2">Customer Details Directory</h4>
            <div className="premium-table-container">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Email Address</th>
                    <th>Phone</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td className="fw-bold">{c.name}</td>
                      <td>{c.email}</td>
                      <td>{c.phone || "No phone recorded"}</td>
                      <td>
                        <span className={`premium-badge ${c.status === "Active" ? "badge-success" : "badge-danger"}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activities and Notifications Grid */}
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="premium-card bg-white shadow-sm h-100">
                <h4 className="fw-bold mb-3 border-bottom pb-2">Recent Activities Logger</h4>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark d-flex justify-content-between align-items-center">
                    <span>👤 John Doe updated billing info</span>
                    <span className="text-muted small">2 mins ago</span>
                  </li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark d-flex justify-content-between align-items-center">
                    <span>⭐ New positive feedback received</span>
                    <span className="text-muted small">1 hour ago</span>
                  </li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark d-flex justify-content-between align-items-center">
                    <span>⚠️ Complaint ticket status changed to Pending</span>
                    <span className="text-muted small">3 hours ago</span>
                  </li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark d-flex justify-content-between align-items-center">
                    <span>💳 Monthly sales report compiled</span>
                    <span className="text-muted small">5 hours ago</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Notifications Panel */}
            <div className="col-lg-6">
              <div className="premium-card bg-white shadow-sm h-100 border-start border-4 border-warning">
                <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                  <h4 className="fw-bold mb-0"><FaBell className="text-warning me-2" /> Live Notifications</h4>
                  <span className="premium-badge badge-warning">4 Alerts</span>
                </div>
                <div className="d-flex flex-column gap-3">
                  <div className="p-3 rounded bg-warning bg-opacity-10 border border-warning border-opacity-20 text-dark">
                    <strong>Feedback Attention Required</strong>
                    <p className="small mb-0 mt-1">A client submitted feedback classified as <strong>Negative</strong>. Please review improvements recommendations immediately.</p>
                  </div>
                  <div className="p-3 rounded bg-indigo-50 border border-indigo-100 text-dark">
                    <strong>Database Growth Threshold reached</strong>
                    <p className="small mb-0 mt-1">Customer profiles database is updating cleanly. Backup scheduled at 12:00 PM.</p>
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

export default Dashboard;