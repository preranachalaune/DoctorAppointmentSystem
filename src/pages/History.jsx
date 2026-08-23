import { useNavigate } from "react-router-dom";

function History() {
  const navigate = useNavigate();

  const appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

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

        </div>

      </nav>

      <div className="dashboard-content">

        <div className="welcome-section">

          <h1>Appointment History 📋</h1>

          <p>
            View all your booked appointments.
          </p>

        </div>

        {appointments.length === 0 ? (

          <div className="no-appointment">

            <h3>No Appointments Yet</h3>

            <p>
              You have not booked any appointments.
            </p>

            <button
              onClick={() =>
                navigate("/book-appointment")
              }
            >
              Book Your First Appointment
            </button>

          </div>

        ) : (

          <div className="appointment-list">

            {appointments.map((appointment) => (

              <div
                className="appointment-card"
                key={appointment.id}
              >

                <h2>
                  {appointment.doctor}
                </h2>

                <p>
                  <strong>📅 Date:</strong>{" "}
                  {appointment.date}
                </p>

                <p>
                  <strong>🕐 Time:</strong>{" "}
                  {appointment.time}
                </p>

                <p>
                  <strong>📝 Reason:</strong>{" "}
                  {appointment.reason}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className="status">
                    {appointment.status}
                  </span>
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default History;