import { useNavigate } from "react-router-dom";

function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/");
  };

  const isPatient = role === "patient";

  return (
    <nav className="dashboard-navbar">

      <div className="brand">
        <span className="brand-icon">🩺</span>
        <h2>Doctor Appointment</h2>
      </div>

      <div className="navbar-actions">

        <button
          onClick={() =>
            navigate(
              isPatient
                ? "/patient-dashboard"
                : "/doctor-dashboard"
            )
          }
        >
          Dashboard
        </button>

        {isPatient ? (
          <>
            <button
              onClick={() => navigate("/book-appointment")}
            >
              Book Appointment
            </button>

            <button
              onClick={() => navigate("/availability")}
            >
              Availability
            </button>

            <button
              onClick={() => navigate("/history")}
            >
              History
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() =>
                navigate("/doctor-appointments")
              }
            >
              Appointments
            </button>

            <button
              onClick={() =>
                navigate("/doctor-availability")
              }
            >
              Availability
            </button>

            <button
              onClick={() =>
                navigate("/doctor-history")
              }
            >
              History
            </button>
          </>
        )}

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;