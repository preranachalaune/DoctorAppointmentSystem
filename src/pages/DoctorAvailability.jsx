import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorAvailability() {
  const navigate = useNavigate();

  const [day, setDay] = useState("");
  const [time, setTime] = useState("");

  const [availability, setAvailability] = useState(() => {
    return JSON.parse(localStorage.getItem("availability")) || [];
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newAvailability = {
      id: Date.now(),
      day,
      time,
    };

    const updatedAvailability = [
      ...availability,
      newAvailability,
    ];

    setAvailability(updatedAvailability);

    localStorage.setItem(
      "availability",
      JSON.stringify(updatedAvailability)
    );

    setDay("");
    setTime("");

    alert("Availability saved successfully!");
  };

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">

        <div className="brand">
          <span className="brand-icon">🩺</span>
          <h2>Doctor Appointment</h2>
        </div>

        <div className="navbar-actions">

          <button
            onClick={() => navigate("/doctor-dashboard")}
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/doctor-appointments")}
          >
            Appointments
          </button>

          <button
            onClick={() => navigate("/doctor-history")}
          >
            History
          </button>

        </div>

      </nav>

      <div className="dashboard-content">

        <div className="welcome-section">

          <h1>My Availability 🕐</h1>

          <p>
            Set the days and times when you are available
            for appointments.
          </p>

        </div>

        <div className="appointment-form-card">

          <form onSubmit={handleSubmit}>

            <label>Available Day</label>

            <select
              value={day}
              onChange={(e) => setDay(e.target.value)}
              required
            >

              <option value="">
                Select a day
              </option>

              <option value="Sunday">
                Sunday
              </option>

              <option value="Monday">
                Monday
              </option>

              <option value="Tuesday">
                Tuesday
              </option>

              <option value="Wednesday">
                Wednesday
              </option>

              <option value="Thursday">
                Thursday
              </option>

              <option value="Friday">
                Friday
              </option>

              <option value="Saturday">
                Saturday
              </option>

            </select>


            <label>Available Time</label>

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />


            <button
              type="submit"
              className="login-btn"
            >
              Save Availability
            </button>

          </form>

        </div>


        {/* Saved Availability */}

        <div className="appointment-list">

          <h2>Saved Availability</h2>

          {availability.length === 0 ? (

            <p>
              No availability has been added yet.
            </p>

          ) : (

            availability.map((item) => (

              <div
                className="appointment-card"
                key={item.id}
              >

                <h3>{item.day}</h3>

                <p>
                  <strong>🕐 Time:</strong>{" "}
                  {item.time}
                </p>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default DoctorAvailability;