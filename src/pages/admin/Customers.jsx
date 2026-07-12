
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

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
      alert("Please fill all fields!");
      return;
    }

    const customer = {
      name,
      email,
      phone,
      status
    };

    axios
      .post("http://localhost:8080/api/customers", customer)
      .then(() => {

        alert("Customer Added Successfully!");

        setName("");
        setEmail("");
        setPhone("");
        setStatus("Active");

        fetchCustomers();

      })
      .catch((error) => {

  console.log("ERROR:", error);

  if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data);
  }

  alert("Failed to add customer!");

});
  };

  const deleteCustomer = (id) => {

    axios
      .delete(`http://localhost:8080/api/customers/${id}`)
      .then(() => {

        alert("Customer Deleted Successfully!");

        fetchCustomers();

      })
      .catch((error) => {

        console.log(error);

        alert("Failed to delete customer!");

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

    const customer = {
      name: editName,
      email: editEmail,
      phone: editPhone,
      status: editStatus
    };

    axios
      .put(
        `http://localhost:8080/api/customers/${editId}`,
        customer
      )
      .then(() => {

        alert("Customer Updated Successfully!");

        setEditId(null);

        fetchCustomers();

      })
      .catch((error) => {

        console.log(error);

        alert("Failed to update customer!");

      });

  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">
            Customer Management
          </h2>

          <div className="row mb-4">

            <div className="col-md-4">
              <div className="card bg-primary text-white shadow p-3">
                <h1>{customers.length}</h1>
                <h5>Total Customers</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-success text-white shadow p-3">
                <h1>
                  {
                    customers.filter(
                      customer => customer.status === "Active"
                    ).length
                  }
                </h1>
                <h5>Active Customers</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-danger text-white shadow p-3">
                <h1>
                  {
                    customers.filter(
                      customer => customer.status === "Inactive"
                    ).length
                  }
                </h1>
                <h5>Inactive Customers</h5>
              </div>
            </div>

          </div>

          <div className="card shadow p-4 mb-4">

            <div className="row">

              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="col-md-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="col-md-2">
                <select
                  className="form-control"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="col-md-2">
                <button
                  className="btn btn-success w-100"
                  onClick={addCustomer}
                >
                  Add Customer
                </button>
              </div>

            </div>

          </div>

          <div className="card shadow p-3 mb-4">

            <input
              type="text"
              className="form-control"
              placeholder="Search Customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          {
            editId && (

              <div className="card shadow p-4 mb-4">

                <h4 className="mb-3">
                  Update Customer
                </h4>

                <div className="row">

                  <div className="col-md-3">
                    <input
                      type="text"
                      className="form-control"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  </div>

                  <div className="col-md-3">
                    <input
                      type="email"
                      className="form-control"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                    />
                  </div>

                  <div className="col-md-2">
                    <input
                      type="text"
                      className="form-control"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                    />
                  </div>

                  <div className="col-md-2">
                    <select
                      className="form-control"
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>

                  <div className="col-md-2">
                    <button
                      className="btn btn-warning w-100"
                      onClick={updateCustomer}
                    >
                      Update
                    </button>
                  </div>

                </div>

              </div>

            )
          }

          <div className="row">

            {
              customers
                .filter(customer =>
                  customer.name
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((customer) => (

                  <div
                    className="col-md-4"
                    key={customer.id}
                  >

                    <div className="card shadow text-center p-4 mb-4">

                      <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        className="rounded-circle mx-auto"
                        width="100"
                        alt="customer"
                      />

                      <h3 className="mt-3">
                        {customer.name}
                      </h3>

                      <p className="text-muted">
                        {customer.email}
                      </p>

                      <h5>
                        {customer.phone}
                      </h5>

                      <span
                        className={`badge mb-3 ${
                          customer.status === "Active"
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                      >
                        {customer.status}
                      </span>

                      <div>

                        <button
                          className="btn btn-warning me-2"
                          onClick={() => editCustomer(customer)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger"
                          onClick={() => deleteCustomer(customer.id)}
                        >
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>

                ))
            }

          </div>

        </div>

      </div>

    </>
  );
}

export default Customers;

