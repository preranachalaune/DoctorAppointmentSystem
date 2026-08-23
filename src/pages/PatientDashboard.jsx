import { useNavigate } from "react-router-dom";

function PatientDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="dashboard-page">

      {/* Navbar */}
      <nav className="dashboard-navbar">

        <div className="brand">
          <span className="brand-icon">🩺</span>
          <h2>Doctor Appointment</h2>
        </div>

        <div className="navbar-actions">

          <button
            onClick={() => navigate("/patient-dashboard")}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/history")}
          >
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

      {/* Main */}
      <div className="dashboard-content">

        <div className="welcome-section">
          <h1>Welcome, Patient 👋</h1>

          <p>
            Manage your appointments and find the right doctor
            for your healthcare needs.
          </p>
        </div>

        {/* Cards */}
        <div className="dashboard-cards">

          <div className="dashboard-card">

            <div className="card-icon">
              📅
            </div>

            <h3>Book Appointment</h3>

            <p>
              Schedule an appointment with your preferred doctor.
            </p>

            <button
              onClick={() => navigate("/book-appointment")}
            >
              Book Now →
            </button>

          </div>


          <div className="dashboard-card">

            <div className="card-icon">
              📋
            </div>

            <h3>Appointment History</h3>

            <p>
              Check your previous and current appointment records.
            </p>

            <button
              onClick={() => navigate("/history")}
            >
              View History →
            </button>

          </div>


          <div className="dashboard-card">

            <div className="card-icon">
              🕐
            </div>

            <h3>Doctor Availability</h3>

            <p>
              Check available doctors and their appointment times.
            </p>

            <button
              onClick={() => navigate("/availability")}
            >
              Check Availability →
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PatientDashboard;