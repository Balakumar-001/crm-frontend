import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Swal from "sweetalert2";
import { FaClipboardList } from "react-icons/fa";

function Sales() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    axios
      .get("http://localhost:8080/api/orders")
      .then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const updateStatus = (orderId, newStatus) => {
    axios
      .put(`http://localhost:8080/api/orders/${orderId}`, { status: newStatus })
      .then(() => {
        Swal.fire("Updated", `Order status updated to ${newStatus}`, "success");
        loadOrders();
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error", "Failed to update order status", "error");
      });
  };

  // Calculate stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.price, 0);
  const totalOrders = orders.length;
  const pendingPayments = orders.filter(o => o.status !== "Delivered").length;

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">Sales Performance</h1>
              <p className="text-muted">Analyze invoice statuses, active orders, and top product sales.</p>
            </div>
          </div>

          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-success shadow-sm text-center">
                <span className="text-success small uppercase fw-bold d-block mb-1">Total Revenue</span>
                <h2 className="fw-extrabold text-success mb-0">₹{totalRevenue.toLocaleString()}</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-indigo-500 shadow-sm text-center">
                <span className="text-muted small uppercase fw-bold d-block mb-1">Total Orders</span>
                <h2 className="fw-extrabold text-indigo-900 mb-0">{totalOrders}</h2>
              </div>
            </div>

            <div className="col-md-4">
              <div className="premium-card bg-white border-start border-4 border-danger shadow-sm text-center">
                <span className="text-danger small uppercase fw-bold d-block mb-1">Pending Orders</span>
                <h2 className="fw-extrabold text-danger mb-0">{pendingPayments}</h2>
              </div>
            </div>
          </div>

          {/* Manage Orders Section */}
          <div className="premium-card bg-white shadow-sm mb-4">
            <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
              <FaClipboardList className="text-primary" />
              <h4 className="fw-bold mb-0">Manage Customer Orders</h4>
            </div>

            {loading ? (
              <div className="text-center py-4 text-muted">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="text-center py-4 text-muted">No orders placed yet.</div>
            ) : (
              <div className="premium-table-container">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer Name</th>
                      <th>Customer Email</th>
                      <th>Product</th>
                      <th>Amount</th>
                      <th>Payment Method</th>
                      <th>Current Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td className="fw-bold">{order.userName}</td>
                        <td>{order.userEmail}</td>
                        <td>{order.productName}</td>
                        <td>₹{order.price}</td>
                        <td>{order.paymentMethod || "Not Selected"}</td>
                        <td>
                          <span
                            className={`premium-badge ${
                              order.status === "Delivered"
                                ? "badge-success"
                                : order.status === "Shipped"
                                ? "badge-primary"
                                : "badge-warning"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <select
                            className="form-select form-select-sm"
                            value={order.status}
                            onChange={(e) => updateStatus(order.id, e.target.value)}
                            style={{ maxWidth: "130px", fontSize: "12px", borderRadius: "6px" }}
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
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

export default Sales;