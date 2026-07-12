import ChatBot from "../../components/ChatBot";
import { useNavigate } from "react-router-dom";
import UserNavbar from "../../components/UserNavbar";
import UserSidebar from "../../components/UserSidebar";

function UserDashboard() {
  const navigate = useNavigate();
  return (
    <>
      {/* Navbar */}
      <UserNavbar />

      <div className="d-flex">

        {/* Sidebar */}
        <UserSidebar />

        {/* Main Content */}
        <div
          className="container-fluid p-4"
          style={{
            backgroundColor: "#f3f4f6",
            minHeight: "100vh"
          }}
        >

          <h1>User Dashboard</h1>
          <hr />

          {/* Top Cards */}
          <div className="row mt-4">

            <div className="col-md-3">
              <div
  className="card bg-primary text-white shadow"
  style={{ cursor: "pointer" }}
  onClick={() => navigate("/user-orders")}
>
                <div className="card-body">
                  <h1>5</h1>
                  <h4>My Orders</h4>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card bg-success text-white shadow">
                <div className="card-body">
                  <h1>2</h1>
                  <h4>Pending Requests</h4>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div
  className="card bg-warning shadow"
  style={{ cursor: "pointer" }}
  onClick={() => navigate("/user-notifications")}
>
                <div className="card-body">
                  <h1>3</h1>
                  <h4>Notifications</h4>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card bg-danger text-white shadow">
                <div className="card-body">
                  <h1>850</h1>
                  <h4>Reward Points</h4>
                </div>
              </div>
            </div>

          </div>

          {/* Middle Section */}
          <div className="row mt-5">

            <div className="col-md-6">
              <div className="card shadow">
                <div className="card-body">

                  <h3>Recent Activities</h3>
                  <hr />

                  <ul>
                    <li>Order #1001 placed successfully.</li>
                    <li>Profile updated.</li>
                    <li>Support request submitted.</li>
                    <li>Reward points credited.</li>
                  </ul>

                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow">
                <div className="card-body">

                  <h3>Latest Notifications</h3>
                  <hr />

                  <ul>
                    <li>50% discount available.</li>
                    <li>Your order has been shipped.</li>
                    <li>Premium membership expires in 10 days.</li>
                    <li>New features added.</li>
                  </ul>

                </div>
              </div>
            </div>

          </div>

          {/* Bottom Section */}
          <div className="row mt-5">

            <div className="col-md-6">
              <div className="card shadow">
                <div className="card-body">

                  <h3>Upcoming Appointments</h3>
                  <hr />

                  <table className="table">

                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Time</th>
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
              <div className="card shadow">
                <ChatBot />
                <div className="card-body">

                  <h3>Support Tickets</h3>
                  <hr />

                  <table className="table">

                    <thead>
                      <tr>
                        <th>Ticket ID</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>

                      <tr>
                        <td>#201</td>
                        <td className="text-success">
                          Resolved
                        </td>
                      </tr>

                      <tr>
                        <td>#202</td>
                        <td className="text-warning">
                          Pending
                        </td>
                      </tr>

                    </tbody>

                  </table>

                </div>
              </div>
            </div>

          </div>

        </div>
        

      </div>
    </>
  );
}

export default UserDashboard;