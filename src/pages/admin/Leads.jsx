import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Leads() {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Lead Pipeline</h2>

          <div className="row">

            <div className="col-md-4">
              <div className="card bg-primary text-white p-4 shadow">
                <h1>45</h1>
                <h5>New Leads</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-success text-white p-4 shadow">
                <h1>28</h1>
                <h5>Qualified Leads</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-warning text-dark p-4 shadow">
                <h1>12</h1>
                <h5>Converted Leads</h5>
              </div>
            </div>

          </div>

          <div className="card shadow mt-4 p-4">
            <h4>Recent Leads</h4>

            <table className="table">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Source</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Rahul</td>
                  <td>Website</td>
                  <td><span className="badge bg-primary">New</span></td>
                </tr>

                <tr>
                  <td>Arun</td>
                  <td>Instagram</td>
                  <td><span className="badge bg-success">Qualified</span></td>
                </tr>

              </tbody>
            </table>

          </div>

        </div>
      </div>
    </>
  );
}

export default Leads;