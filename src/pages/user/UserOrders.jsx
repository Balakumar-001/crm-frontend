import React, { useEffect, useState } from "react";
import axios from "axios";
import UserSidebar from "../../components/UserSidebar";
import UserNavbar from "../../components/UserNavbar";
import { FaShoppingBag } from "react-icons/fa";
import Swal from "sweetalert2";

function UserOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserOrders();
  }, []);

  const fetchUserOrders = () => {
    let email = "";
    try {
      const u = JSON.parse(localStorage.getItem("user"));
      if (u && u.email) email = u.email;
    } catch (e) {
      console.error(e);
    }

    if (email) {
      axios
        .get(`http://localhost:8080/api/orders?email=${email}`)
        .then((res) => {
          setOrders(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  };

  const cancelOrder = (orderId) => {
    Swal.fire({
      title: "Cancel Order?",
      text: "Are you sure you want to cancel this order?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, cancel it!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .put(`http://localhost:8080/api/orders/${orderId}`, { status: "Cancelled" })
          .then(() => {
            Swal.fire("Cancelled", "Order cancelled successfully.", "success");
            fetchUserOrders();
          })
          .catch(() => {
            Swal.fire("Error", "Failed to cancel order.", "error");
          });
      }
    });
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <UserSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <UserNavbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex align-items-center gap-2 mb-4">
            <FaShoppingBag className="text-primary" />
            <h2 className="fw-bold mb-0">My Orders</h2>
          </div>

          <div className="premium-card bg-white shadow-sm">
            {loading ? (
              <div className="text-center py-4 text-muted">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="text-center py-5 text-muted">
                You haven't placed any orders yet. Go to the Products section to shop!
              </div>
            ) : (
              <div className="premium-table-container">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Product Name</th>
                      <th>Price</th>
                      <th>Payment Method</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td className="fw-bold">{order.productName}</td>
                        <td>₹{order.price.toLocaleString()}</td>
                        <td>{order.paymentMethod || "Not Selected"}</td>
                        <td>
                          <span
                            className={`premium-badge ${
                              order.status === "Delivered"
                                ? "badge-success"
                                : order.status === "Shipped"
                                ? "badge-primary"
                                : order.status === "Cancelled"
                                ? "badge-danger"
                                : "badge-warning"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td>
                          {order.status !== "Cancelled" && order.status !== "Delivered" ? (
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => cancelOrder(order.id)}
                            >
                              Cancel
                            </button>
                          ) : (
                            <span className="text-muted small italic">N/A</span>
                          )}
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

export default UserOrders;