import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Reports() {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">

          <h2>Reports</h2>

          <div className="row">

            <div className="col-md-4">
              <div className="card bg-primary text-white p-3">
                <h3>150</h3>
                <p>Total Customers</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-success text-white p-3">
                <h3>₹50,000</h3>
                <p>Monthly Revenue</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-danger text-white p-3">
                <h3>40</h3>
                <p>New Leads</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Reports;