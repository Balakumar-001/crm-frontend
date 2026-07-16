import React, { useState, useEffect } from "react";
import ChatBot from "../../components/ChatBot";
import { useNavigate } from "react-router-dom";
import UserNavbar from "../../components/UserNavbar";
import UserSidebar from "../../components/UserSidebar";
import axios from "axios";
import Swal from "sweetalert2";
import { FaBoxOpen, FaClock, FaBell, FaAward, FaCalendarAlt, FaTicketAlt } from "react-icons/fa";
import { getTranslation } from "../../utils/translate";

function UserDashboard() {
  const navigate = useNavigate();
  const t = getTranslation();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/products")
      .then(res => {
        setProducts(res.data.slice(0, 3));
      })
      .catch(err => console.log(err));
  }, []);

  const buyProduct = (product) => {
    const user = JSON.parse(localStorage.getItem("user")) || { name: "User", email: "" };

    Swal.fire({
      title: t.selectPayment || "Select Payment Option",
      html: `
        <div style="text-align: left; padding: 10px;">
          <p><strong>Item:</strong> ${product.productName}</p>
          <p><strong>Price:</strong> ₹${product.price.toLocaleString()}</p>
          <hr />
          <p>Please select your checkout option:</p>
        </div>
      `,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "💵 Cash on Delivery",
      cancelButtonText: "💳 Online Payment",
      confirmButtonColor: "#10b981",
      cancelButtonColor: "#3b82f6"
    }).then((result) => {
      let paymentMethod = "";
      if (result.isConfirmed) {
        paymentMethod = "Cash on Delivery";
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        paymentMethod = "Online Payment";
      } else {
        return;
      }

      const order = {
        userName: user.name,
        userEmail: user.email,
        productName: product.productName,
        price: product.price,
        status: "Processing",
        paymentMethod: paymentMethod
      };

      axios
        .post("http://localhost:8080/api/orders", order)
        .then(() => {
          Swal.fire("Order Placed", `Your order with ${paymentMethod} has been submitted successfully.`, "success");
        })
        .catch(() => {
          Swal.fire("Error", "Failed to submit order.", "error");
        });
    });
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <UserSidebar />

      {/* Main Panel */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Navbar */}
        <UserNavbar />

        {/* Dashboard Content */}
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-extrabold mb-1">{t.userWorkspace}</h1>
              <p className="text-muted">{t.welcomeBack}</p>
            </div>
            <span className="premium-badge badge-primary px-3 py-2">{t.premiumMember}</span>
          </div>

          {/* Stat Cards */}
          <div className="row g-4 mb-5">
            <div className="col-md-3">
              <div
                className="premium-card bg-white border-start border-4 border-indigo-500 shadow-sm"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/user-orders")}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small uppercase fw-bold d-block mb-1">{t.orders}</span>
                    <h2 className="fw-extrabold text-indigo-900 mb-0">5</h2>
                  </div>
                  <div className="bg-indigo-100 text-indigo-600 rounded-circle p-3">
                    <FaBoxOpen size={24} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="premium-card bg-white border-start border-4 border-emerald-500 shadow-sm">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small uppercase fw-bold d-block mb-1">{t.pendingRequests}</span>
                    <h2 className="fw-extrabold text-emerald-900 mb-0">2</h2>
                  </div>
                  <div className="bg-emerald-100 text-emerald-600 rounded-circle p-3">
                    <FaClock size={24} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div
                className="premium-card bg-white border-start border-4 border-amber-500 shadow-sm"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/user-notifications")}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small uppercase fw-bold d-block mb-1">{t.notifications}</span>
                    <h2 className="fw-extrabold text-amber-900 mb-0">3</h2>
                  </div>
                  <div className="bg-amber-100 text-amber-600 rounded-circle p-3">
                    <FaBell size={24} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="premium-card bg-white border-start border-4 border-rose-500 shadow-sm">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small uppercase fw-bold d-block mb-1">{t.rewardPoints}</span>
                    <h2 className="fw-extrabold text-rose-900 mb-0">850</h2>
                  </div>
                  <div className="bg-rose-100 text-rose-600 rounded-circle p-3">
                    <FaAward size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Ordering / Available Products */}
          <div className="premium-card bg-white shadow-sm mb-5">
            <h3 className="fw-bold mb-3 border-bottom pb-2">{t.availableProducts || "Available Products"}</h3>
            {products.length === 0 ? (
              <p className="text-muted small">No products currently listed.</p>
            ) : (
              <div className="row g-3">
                {products.map(p => (
                  <div className="col-md-4" key={p.id}>
                    <div className="p-3 border rounded-3 bg-light h-100 d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="fw-bold mb-1">{p.productName}</h5>
                        <span className="badge bg-primary mb-2">{p.category}</span>
                        <h6 className="fw-bold text-dark">₹{p.price.toLocaleString()}</h6>
                      </div>
                      <button className="premium-btn premium-btn-primary btn-sm w-100 justify-content-center mt-3" onClick={() => buyProduct(p)}>
                        {t.placeOrderBtn || "Place Order"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Activities and Notifications */}
          <div className="row g-4 mb-5">
            <div className="col-md-6">
              <div className="premium-card bg-white shadow-sm">
                <h3 className="fw-bold mb-3 border-bottom pb-2">{t.recentActivities}</h3>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">📦 Order #1001 placed successfully.</li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">👤 Profile information updated.</li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">🛠 Support request submitted to admin.</li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">💎 Reward points credited to wallet.</li>
                </ul>
              </div>
            </div>

            <div className="col-md-6">
              <div className="premium-card bg-white shadow-sm">
                <h3 className="fw-bold mb-3 border-bottom pb-2">{t.latestNotifications}</h3>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">🎉 50% discount available on new upgrades.</li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">🚚 Your order has been shipped and is in transit.</li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">⚠️ Premium membership expires in 10 days.</li>
                  <li className="list-group-item px-0 py-3 bg-transparent text-dark">✨ New AI feedback features added to modules.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Appointments & Support Tickets */}
          <div className="row g-4">
            <div className="col-md-6">
              <div className="premium-card bg-white shadow-sm">
                <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
                  <FaCalendarAlt className="text-primary" />
                  <h3 className="fw-bold mb-0">{t.upcomingAppointments}</h3>
                </div>
                <div className="premium-table-container">
                  <table className="premium-table">
                    <thead>
                      <tr>
                        <th>{t.date}</th>
                        <th>{t.time}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>15 July</td>
                        <td>10:00 AM</td>
                      </tr>
                      <tr>
                        <td>18 July</td>
                        <td>2:30 PM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="premium-card bg-white shadow-sm position-relative">
                <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2">
                  <FaTicketAlt className="text-primary" />
                  <h3 className="fw-bold mb-0">{t.supportTickets}</h3>
                </div>
                <div className="premium-table-container">
                  <table className="premium-table">
                    <thead>
                      <tr>
                        <th>{t.ticketId}</th>
                        <th>{t.status}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>#201</td>
                        <td><span className="premium-badge badge-success">{t.resolved}</span></td>
                      </tr>
                      <tr>
                        <td>#202</td>
                        <td><span className="premium-badge badge-warning">{t.pending}</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ChatBot />
    </div>
  );
}

export default UserDashboard;