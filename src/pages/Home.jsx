import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right,#4f46e5,#9333ea)"
      }}
    >
      <div className="row w-75">

        <div className="col-md-6">
          <div className="card shadow p-5 text-center">
            <h2>User Login</h2>

            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/login")}
            >
              Login as User
            </button>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow p-5 text-center">
            <h2>Admin Login</h2>

            <button
              className="btn btn-dark mt-3"
              onClick={() => navigate("/adminlogin")}
            >
              Login as Admin
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;