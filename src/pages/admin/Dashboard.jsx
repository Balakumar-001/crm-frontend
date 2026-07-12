import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Dashboard() {

  const [totalCustomers, setTotalCustomers] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/customers")
      .then((response) => {
        setTotalCustomers(response.data.length);
      })
      .catch((error) => {
        console.log("Error fetching customers:", error);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container-fluid mt-4">

          <h2 className="mb-4">Dashboard Overview</h2>

          {/* Statistics Cards */}
          <div className="row">

            <div className="col-md-3 mb-4">
              <div className="card bg-primary text-white shadow p-3">
                <h1>{totalCustomers}</h1>
                <h5>Total Customers</h5>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card bg-success text-white shadow p-3">
                <h1>40</h1>
                <h5>New Leads</h5>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card bg-danger text-white shadow p-3">
                <h1>₹50K</h1>
                <h5>Revenue</h5>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card bg-warning shadow p-3">
                <h1>8</h1>
                <h5>Support Tickets</h5>
              </div>
            </div>

          </div>

          <div className="row">

            {/* Recent Activities */}
            <div className="col-md-6">

              <div className="card shadow p-4 mb-4">

                <h4>Recent Activities</h4>

                <ul className="list-group">

                  <li className="list-group-item">
                    John Doe placed a new order.
                  </li>

                  <li className="list-group-item">
                    Rahul Kumar became a premium customer.
                  </li>

                  <li className="list-group-item">
                    New support ticket created.
                  </li>

                  <li className="list-group-item">
                    Payment received from David Smith.
                  </li>

                </ul>

              </div>

            </div>

            {/* Upcoming Meetings */}
            <div className="col-md-6">

              <div className="card shadow p-4 mb-4">

                <h4>Upcoming Meetings</h4>

                <table className="table">

                  <thead className="table-dark">
                    <tr>
                      <th>Customer</th>
                      <th>Time</th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr>
                      <td>John Doe</td>
                      <td>10:00 AM</td>
                    </tr>

                    <tr>
                      <td>Rahul Kumar</td>
                      <td>1:30 PM</td>
                    </tr>

                    <tr>
                      <td>David Smith</td>
                      <td>4:00 PM</td>
                    </tr>

                  </tbody>

                </table>

              </div>

            </div>

          </div>

          <div className="row">

            {/* Top Customers */}
            <div className="col-md-6">

              <div className="card shadow p-4 mb-4">

                <h4>Top Customers</h4>

                <ol>

                  <li>John Doe</li>
                  <li>Rahul Kumar</li>
                  <li>David Smith</li>
                  <li>Arun Kumar</li>

                </ol>

              </div>

            </div>

            {/* Monthly Targets */}
            <div className="col-md-6">

              <div className="card shadow p-4 mb-4">

                <h4>Monthly Targets</h4>

                <p>Sales Target</p>

                <div className="progress mb-3">
                  <div
                    className="progress-bar bg-success"
                    style={{ width: "80%" }}
                  >
                    80%
                  </div>
                </div>

                <p>Customer Growth</p>

                <div className="progress mb-3">
                  <div
                    className="progress-bar bg-primary"
                    style={{ width: "65%" }}
                  >
                    65%
                  </div>
                </div>

                <p>Lead Conversion</p>

                <div className="progress">
                  <div
                    className="progress-bar bg-warning"
                    style={{ width: "90%" }}
                  >
                    90%
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Quick Actions */}
          <div className="card shadow p-4 mb-4">

            <h4>Quick Actions</h4>

            <button className="btn btn-primary me-3">
              Add Customer
            </button>

            <button className="btn btn-success me-3">
              Create Lead
            </button>

            <button className="btn btn-danger me-3">
              Generate Report
            </button>

            <button className="btn btn-warning">
              Open Tickets
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;