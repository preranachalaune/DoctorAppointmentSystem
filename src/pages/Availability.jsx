import { useNavigate } from "react-router-dom";

function Availability() {
  const navigate = useNavigate();

  const availability =
    JSON.parse(localStorage.getItem("availability")) || [];

  return (
    <div className="dashboard-page">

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
            onClick={() => navigate("/book-appointment")}
          >
            Book Appointment
          </button>

          <button
            onClick={() => navigate("/history")}
          >
            History
          </button>

        </div>

      </nav>

      <div className="dashboard-content">

        <div className="welcome-section">

          <h1>Doctor Availability 🕐</h1>

          <p>
            Check available days and times before booking
            your appointment.
          </p>

        </div>

        {availability.length === 0 ? (

          <div className="no-appointment">

            <h3>No Availability Found</h3>

            <p>
              Doctors have not added their available
              schedule yet.
            </p>

          </div>

        ) : (

          <div className="appointment-list">

            {availability.map((item) => (

              <div
                className="appointment-card"
                key={item.id}
              >

                <h2>🩺 Doctor Available</h2>

                <p>
                  <strong>📅 Day:</strong>{" "}
                  {item.day}
                </p>

                <p>
                  <strong>🕐 Time:</strong>{" "}
                  {item.time}
                </p>

                <button
                  onClick={() =>
                    navigate("/book-appointment")
                  }
                >
                  Book Appointment →
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Availability;