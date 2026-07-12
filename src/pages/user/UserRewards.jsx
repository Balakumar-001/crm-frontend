import UserNavbar from "../../components/UserNavbar";
import UserSidebar from "../../components/UserSidebar";

function UserRewards() {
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

          <h1>Reward Points</h1>
          <hr />

          <div className="row mt-4">

            <div className="col-md-4">

              <div className="card bg-danger text-white shadow">

                <div className="card-body">

                  <h1>850</h1>

                  <h4>Total Reward Points</h4>

                </div>

              </div>

            </div>

          </div>

          <div className="card shadow mt-4">

            <div className="card-body">

              <h4>Reward History</h4>

              <table className="table mt-3">

                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Points</th>
                    <th>Reason</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>10 July</td>
                    <td>+200</td>
                    <td>Order Purchase</td>
                  </tr>

                  <tr>
                    <td>12 July</td>
                    <td>+150</td>
                    <td>Referral Bonus</td>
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

export default UserRewards;