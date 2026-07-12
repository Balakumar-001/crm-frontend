import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

function Profile() {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">My Profile</h2>

          <div className="row">

            {/* Left Card */}
            <div className="col-md-4">

              <div className="card shadow text-center p-4">

                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="profile"
                  className="rounded-circle mx-auto"
                  width="150"
                />

                <h3 className="mt-3">Admin User</h3>

                <span className="badge bg-success">
                  Active
                </span>

                <p className="mt-3 text-muted">
                  CRM Administrator
                </p>

                <button className="btn btn-primary">
                  Edit Profile
                </button>

              </div>

            </div>

            {/* Right Card */}
            <div className="col-md-8">

              <div className="card shadow p-4">

                <h4 className="mb-4">
                  Personal Information
                </h4>

                <table className="table">

                  <tbody>

                    <tr>
                      <th>Name</th>
                      <td>Admin User</td>
                    </tr>

                    <tr>
                      <th>Email</th>
                      <td>admin@gmail.com</td>
                    </tr>

                    <tr>
                      <th>Phone</th>
                      <td>9876543210</td>
                    </tr>

                    <tr>
                      <th>Department</th>
                      <td>Sales Management</td>
                    </tr>

                    <tr>
                      <th>Experience</th>
                      <td>5 Years</td>
                    </tr>

                    <tr>
                      <th>Location</th>
                      <td>Chennai, India</td>
                    </tr>

                  </tbody>

                </table>

              </div>

              <div className="card shadow mt-4 p-4">

                <h4>Skills</h4>

                <p>Customer Management</p>

                <div className="progress mb-3">
                  <div
                    className="progress-bar bg-primary"
                    style={{ width: "90%" }}
                  >
                    90%
                  </div>
                </div>

                <p>Sales Analysis</p>

                <div className="progress mb-3">
                  <div
                    className="progress-bar bg-success"
                    style={{ width: "85%" }}
                  >
                    85%
                  </div>
                </div>

                <p>Communication</p>

                <div className="progress">
                  <div
                    className="progress-bar bg-warning"
                    style={{ width: "95%" }}
                  >
                    95%
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Profile;