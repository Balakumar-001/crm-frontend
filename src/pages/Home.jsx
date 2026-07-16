import { useNavigate } from "react-router-dom";
import { FaUserShield, FaUserPlus, FaNetworkWired } from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="container-fluid d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #090d16 0%, #1e1b4b 50%, #030712 100%)",
        color: "white"
      }}
    >
      <div className="text-center mb-5 fade-in-page">
        <div className="d-inline-flex bg-indigo-500 bg-opacity-10 text-indigo-400 rounded-circle p-3.5 mb-3 border border-indigo-500 border-opacity-20">
          <FaNetworkWired size={40} />
        </div>
        <h1 className="display-4 fw-extrabold tracking-tight mb-2" style={{ fontFamily: "var(--font-display)" }}>
          CRM RELATIONSHIP CORE
        </h1>
        <p className="text-muted max-w-md mx-auto">
          Please select your access tier to sign in to the customer management workspace.
        </p>
      </div>

      <div className="row w-100 justify-content-center g-4 max-w-4xl fade-in-page" style={{ maxWidth: "850px" }}>
        
        {/* User Card */}
        <div className="col-md-6">
          <div 
            className="premium-card p-5 text-center border-indigo-900 border-opacity-50 text-white h-100 d-flex flex-column align-items-center justify-content-between"
            style={{
              backgroundColor: "rgba(30, 27, 75, 0.4)",
              backdropFilter: "blur(12px)",
              borderRadius: "24px",
              cursor: "pointer",
              transition: "var(--transition)"
            }}
            onClick={() => navigate("/login")}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(99, 102, 241, 0.25)";
              e.currentTarget.style.borderColor = "#6366f1";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
              e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.12)";
            }}
          >
            <div className="mb-4">
              <div className="bg-indigo-500 bg-opacity-20 text-indigo-400 rounded-circle p-3.5 d-inline-flex mb-3">
                <FaUserPlus size={36} />
              </div>
              <h3 className="fw-bold text-indigo-200" style={{ fontFamily: "var(--font-display)" }}>User Workspace</h3>
              <p className="small text-muted mt-2">Access your support tickets, order tracking, rewards points, and submit AI customer feedback.</p>
            </div>
            <button className="premium-btn premium-btn-primary w-100 justify-content-center py-2.5">
              Login as User
            </button>
          </div>
        </div>

        {/* Admin Card */}
        <div className="col-md-6">
          <div 
            className="premium-card p-5 text-center border-rose-950 border-opacity-50 text-white h-100 d-flex flex-column align-items-center justify-content-between"
            style={{
              backgroundColor: "rgba(10, 14, 26, 0.5)",
              backdropFilter: "blur(12px)",
              borderRadius: "24px",
              cursor: "pointer",
              transition: "var(--transition)"
            }}
            onClick={() => navigate("/adminlogin")}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(244, 63, 94, 0.25)";
              e.currentTarget.style.borderColor = "#fb7185";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
              e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.12)";
            }}
          >
            <div className="mb-4">
              <div className="bg-rose-500 bg-opacity-20 text-rose-400 rounded-circle p-3.5 d-inline-flex mb-3">
                <FaUserShield size={36} />
              </div>
              <h3 className="fw-bold text-rose-200" style={{ fontFamily: "var(--font-display)" }}>Admin Console</h3>
              <p className="small text-muted mt-2">Manage customer accounts, verify sales analytics pipelines, resolve tickets, and inspect AI feedback classifications.</p>
            </div>
            <button className="premium-btn premium-btn-danger w-100 justify-content-center py-2.5">
              Login as Admin
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;