import UserNavbar from "../../components/UserNavbar";
import UserSidebar from "../../components/UserSidebar";

function UserSupport() {
  return (
    <>
      <UserNavbar />

      <div className="d-flex">

        <UserSidebar />

        <div
          className="container-fluid p-4"
          style={{
            backgroundColor: "#f3f4f6",
            minHeight: "100vh"
          }}
        >

          <h1>Pending Requests</h1>
          <hr />

          <div className="card shadow mt-4">
            <div className="card-body">

              <h4>Support Requests</h4>

              <table className="table mt-3">

                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Issue</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>#101</td>
                    <td>Password Reset</td>
                    <td className="text-warning">Pending</td>
                  </tr>

                  <tr>
                    <td>#102</td>
                    <td>Order Cancellation</td>
                    <td className="text-warning">Pending</td>
                  </tr>

                </tbody>

              </table>

            </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default UserSupport;