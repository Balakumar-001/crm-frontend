import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Sales() {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Sales Performance</h2>

          <div className="row">

            <div className="col-md-4">
              <div className="card bg-success text-white p-4 shadow">
                <h1>₹50K</h1>
                <h5>Revenue</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-primary text-white p-4 shadow">
                <h1>120</h1>
                <h5>Orders</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-danger text-white p-4 shadow">
                <h1>8</h1>
                <h5>Pending Payments</h5>
              </div>
            </div>

          </div>

          <div className="card shadow mt-4 p-4">

            <h4>Top Products</h4>

            <table className="table">

              <thead className="table-dark">
                <tr>
                  <th>Product</th>
                  <th>Sales</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Laptop</td>
                  <td>₹20,000</td>
                </tr>

                <tr>
                  <td>Mobile</td>
                  <td>₹15,000</td>
                </tr>

                <tr>
                  <td>Headphones</td>
                  <td>₹10,000</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>
      </div>
    </>
  );
}

export default Sales;