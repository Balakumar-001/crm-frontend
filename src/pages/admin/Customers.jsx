import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Swal from "sweetalert2";
import { FaUserPlus, FaSearch, FaEdit, FaTrash, FaUserCircle } from "react-icons/fa";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("Active");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editStatus, setEditStatus] = useState("Active");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = () => {
    axios
      .get("http://localhost:8080/api/customers")
      .then((response) => {
        setCustomers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addCustomer = () => {
    if (!name || !email || !phone) {
      Swal.fire("Warning", "Please fill all fields!", "warning");
      return;
    }

    const customer = { name, email, phone, status };

    axios
      .post("http://localhost:8080/api/customers", customer)
      .then(() => {
        Swal.fire("Added", "Customer Added Successfully!", "success");
        setName("");
        setEmail("");
        setPhone("");
        setStatus("Active");
        fetchCustomers();
      })
      .catch((error) => {
        console.log("ERROR:", error);
        Swal.fire("Error", "Failed to add customer!", "error");
      });
  };

  const deleteCustomer = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will not be able to recover this customer record!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:8080/api/customers/${id}`)
          .then(() => {
            Swal.fire("Deleted!", "Customer Deleted Successfully!", "success");
            fetchCustomers();
          })
          .catch((error) => {
            console.log(error);
            Swal.fire("Error", "Failed to delete customer!", "error");
          });
      }
    });
  };

  const editCustomer = (customer) => {
    setEditId(customer.id);
    setEditName(customer.name);
    setEditEmail(customer.email);
    setEditPhone(customer.phone);
    setEditStatus(customer.status);
  };

  const updateCustomer = () => {
    if (!editName || !editEmail || !editPhone) {
      Swal.fire("Warning", "Please fill all fields!", "warning");
      return;
    }

    const customer = {
      name: editName,
      email: editEmail,
      phone: editPhone,
      status: editStatus
    };

    axios
      .put(`http://localhost:8080/api/customers/${editId}`, customer)
      .then(() => {
        Swal.fire("Updated", "Customer Updated Successfully!", "success");
        setEditId(null);
        fetchCustomers();
      })
      .catch((error) => {
        console.log(error);
        Swal.fire("Error", "Failed to update customer!", "error");
      });
  };

  const viewCustomerOrders = (email, customerName) => {
    axios.get(`http://localhost:8080/api/orders?email=${email}`)
      .then(res => {
        const orders = res.data;
        if (orders.length === 0) {
          Swal.fire("No Orders", `${customerName} has not placed any orders yet.`, "info");
          return;
        }

        let html = `<div style="text-align: left; max-height: 350px; overflow-y: auto;">`;
        orders.forEach((o, i) => {
          html += `
            <div style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <p style="margin: 0; font-weight: bold;">Order #${o.id || i+1} - ${o.productName}</p>
              <p style="margin: 2px 0 0 0; font-size: 13px; color: #4b5563;">Price: ₹${o.price.toLocaleString()} | Mode: ${o.paymentMethod || 'N/A'}</p>
              <p style="margin: 2px 0 0 0; font-size: 13px; color: #4b5563;">Status: <span class="badge ${o.status === 'Delivered' ? 'bg-success' : 'bg-warning'}">${o.status}</span></p>
            </div>
          `;
        });
        html += `</div>`;

        Swal.fire({
          title: `Orders: ${customerName}`,
          html: html,
          confirmButtonColor: "#4f46e5",
          confirmButtonText: "Close"
        });
      })
      .catch(err => {
        console.error(err);
        Swal.fire("Error", "Failed to load orders.", "error");
      });
  };

  return (
    <div className="d-flex bg-primary-light" style={{ minHeight: "100vh" }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar />
        <div className="container-fluid p-4 fade-in-page">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="fw-bold mb-1">Customer Management</h1>
              <p className="text-muted">Register, edit, search, and delete active enterprise customer accounts.</p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="premium-card bg-white p-4 border-start border-4 border-indigo-500 shadow-sm text-center">
                <span className="text-muted small uppercase fw-bold d-block mb-1">Total Customers</span>
                <h2 className="fw-extrabold text-indigo-900 mb-0">{customers.length}</h2>
              </div>
            </div>
            <div className="col-md-4">
              <div className="premium-card bg-white p-4 border-start border-4 border-success shadow-sm text-center">
                <span className="text-success small uppercase fw-bold d-block mb-1">Active Accounts</span>
                <h2 className="fw-extrabold text-success mb-0">
                  {customers.filter((c) => c.status === "Active").length}
                </h2>
              </div>
            </div>
            <div className="col-md-4">
              <div className="premium-card bg-white p-4 border-start border-4 border-danger shadow-sm text-center">
                <span className="text-danger small uppercase fw-bold d-block mb-1">Inactive Accounts</span>
                <h2 className="fw-extrabold text-danger mb-0">
                  {customers.filter((c) => c.status === "Inactive").length}
                </h2>
              </div>
            </div>
          </div>

          {/* Add Customer Panel */}
          <div className="premium-card bg-white mb-4 p-4 shadow-sm">
            <h4 className="fw-bold mb-3"><FaUserPlus className="me-2 text-primary" /> Add New Customer</h4>
            <div className="row g-3">
              <div className="col-md-3">
                <input
                  type="text"
                  className="premium-input"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <input
                  type="email"
                  className="premium-input"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <input
                  type="text"
                  className="premium-input"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="col-md-2">
                <select
                  className="form-select bg-light"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={{ height: "45px" }}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="col-md-2">
                <button className="premium-btn premium-btn-primary w-100 justify-content-center py-2.5" onClick={addCustomer}>
                  Add Customer
                </button>
              </div>
            </div>
          </div>

          {/* Search Panel */}
          <div className="premium-card bg-white mb-4 p-3 shadow-sm">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <FaSearch className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 bg-light"
                placeholder="Search customers by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Edit Panel */}
          {editId && (
            <div className="premium-card bg-white mb-4 p-4 border-warning shadow-sm">
              <h4 className="fw-bold mb-3 text-warning"><FaEdit className="me-2" /> Update Customer Record</h4>
              <div className="row g-3">
                <div className="col-md-3">
                  <input
                    type="text"
                    className="premium-input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="email"
                    className="premium-input"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="text"
                    className="premium-input"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                  />
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select bg-light"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    style={{ height: "45px" }}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <button className="premium-btn bg-warning text-white w-100 justify-content-center py-2.5" style={{ border: "none" }} onClick={updateCustomer}>
                    Update
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Customers Grid */}
          <div className="row g-4">
            {customers
              .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
              .map((c) => (
                <div className="col-md-4" key={c.id}>
                  <div className="premium-card bg-white text-center p-4 shadow-sm border">
                    <div className="d-inline-flex bg-indigo-50 text-indigo-600 rounded-circle p-3 mb-3">
                      <FaUserCircle size={50} />
                    </div>
                    <h3 className="fw-bold text-gray-900 mb-1">{c.name}</h3>
                    <p className="text-muted small mb-2">{c.email}</p>
                    <h5 className="fw-semibold text-gray-800 mb-3">{c.phone || "No phone recorded"}</h5>
                    <div className="mb-3">
                      <span className={`premium-badge ${c.status === "Active" ? "badge-success" : "badge-danger"}`}>
                        {c.status}
                      </span>
                    </div>
                    <div className="d-flex justify-content-center gap-2 border-top pt-3 flex-wrap">
                      <button className="btn btn-xs btn-outline-primary" onClick={() => viewCustomerOrders(c.email, c.name)}>
                        <FaUserCircle className="me-1" /> Orders
                      </button>
                      <button className="btn btn-xs btn-outline-warning" onClick={() => editCustomer(c)}>
                        <FaEdit className="me-1" /> Edit
                      </button>
                      <button className="btn btn-xs btn-outline-danger" onClick={() => deleteCustomer(c.id)}>
                        <FaTrash className="me-1" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Customers;
