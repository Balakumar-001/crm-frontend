import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Communications() {
  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Communications</h2>

          <div className="row">

            {/* Email History */}
            <div className="col-md-6">
              <div className="card shadow p-3 mb-4">

                <h4>Email History</h4>

                <table className="table table-bordered">

                  <thead className="table-primary">
                    <tr>
                      <th>Customer</th>
                      <th>Subject</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>John</td>
                      <td>Order Confirmation</td>
                      <td>Sent</td>
                    </tr>

                    <tr>
                      <td>David</td>
                      <td>Payment Reminder</td>
                      <td>Delivered</td>
                    </tr>

                    <tr>
                      <td>Smith</td>
                      <td>Welcome Mail</td>
                      <td>Sent</td>
                    </tr>
                  </tbody>

                </table>

              </div>
            </div>

            {/* Call Logs */}
            <div className="col-md-6">
              <div className="card shadow p-3 mb-4">

                <h4>Call Logs</h4>

                <table className="table table-bordered">

                  <thead className="table-success">
                    <tr>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Duration</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>John</td>
                      <td>15-06-2026</td>
                      <td>10 mins</td>
                    </tr>

                    <tr>
                      <td>Rahul</td>
                      <td>14-06-2026</td>
                      <td>8 mins</td>
                    </tr>

                    <tr>
                      <td>Arun</td>
                      <td>13-06-2026</td>
                      <td>15 mins</td>
                    </tr>
                  </tbody>

                </table>

              </div>
            </div>

          </div>

          {/* Messages */}
          <div className="card shadow p-3">

            <h4>Messages</h4>

            <table className="table table-bordered">

              <thead className="table-warning">
                <tr>
                  <th>Customer</th>
                  <th>Message</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>David</td>
                  <td>Need product details</td>
                  <td>Unread</td>
                </tr>

                <tr>
                  <td>John</td>
                  <td>Payment completed</td>
                  <td>Read</td>
                </tr>

                <tr>
                  <td>Smith</td>
                  <td>Issue resolved</td>
                  <td>Read</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </>
  );
}

export default Communications;