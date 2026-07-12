import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Support() {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Customer Support Center</h2>

          <div className="row">

            <div className="col-md-4">
              <div className="card bg-danger text-white p-4 shadow">
                <h1>8</h1>
                <h5>Open Tickets</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-warning text-dark p-4 shadow">
                <h1>5</h1>
                <h5>Pending Tickets</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-success text-white p-4 shadow">
                <h1>25</h1>
                <h5>Resolved Tickets</h5>
              </div>
            </div>

          </div>

          <div className="card shadow mt-4 p-4">

            <h4>Recent Support Requests</h4>

            <table className="table">

              <thead className="table-dark">
                <tr>
                  <th>Customer</th>
                  <th>Issue</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>John</td>
                  <td>Payment Failed</td>
                  <td>
                    <span className="badge bg-danger">
                      Open
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>David</td>
                  <td>Order Delay</td>
                  <td>
                    <span className="badge bg-success">
                      Resolved
                    </span>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>
      </div>
    </>
  );
}

export default Support;