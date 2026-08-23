import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <nav className="dashboard-navbar">
        <div className="brand">
          <span className="brand-icon">🩺</span>
          <h2>Doctor Appointment</h2>
        </div>

        <div className="navbar-actions">
          <button onClick={() => navigate("/doctor-dashboard")}>
            Dashboard
          </button>

          <button onClick={() => navigate("/doctor-history")}>
            History
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome, Doctor 👋</h1>

          <p>
            Manage appointments, update your availability,
            and review patient records from one place.
          </p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <div className="card-icon">📋</div>

            <h3>My Appointments</h3>

            <p>
              View and manage all patient appointment requests.
            </p>

            <button
              onClick={() =>
                navigate("/doctor-appointments")
              }
            >
              View Appointments →
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">🕐</div>

            <h3>My Availability</h3>

            <p>
              Set your available days and appointment times.
            </p>

            <button
              onClick={() =>
                navigate("/doctor-availability")
              }
            >
              Manage Availability →
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📚</div>

            <h3>Appointment History</h3>

            <p>
              Review previous patient appointment records.
            </p>

            <button
              onClick={() =>
                navigate("/doctor-history")
              }
            >
              View History →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;