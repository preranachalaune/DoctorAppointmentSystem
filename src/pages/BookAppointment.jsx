import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const appointment = {
      id: Date.now(),
      doctor,
      date,
      time,
      reason,
      status: "Pending",
    };

    const existingAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    existingAppointments.push(appointment);

    localStorage.setItem(
      "appointments",
      JSON.stringify(existingAppointments)
    );

    alert("Appointment booked successfully!");

    navigate("/history");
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
            onClick={() => navigate("/patient-dashboard")}
          >
            Dashboard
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
          <h1>Book an Appointment 📅</h1>

          <p>
            Choose your doctor, date and preferred time.
          </p>
        </div>

        <div className="appointment-form-card">

          <form onSubmit={handleSubmit}>

            <label>Choose Doctor</label>

            <select
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              required
            >
              <option value="">
                Select a doctor
              </option>

              <option value="Dr. Sharma">
                Dr. Sharma - Cardiologist
              </option>

              <option value="Dr. Thapa">
                Dr. Thapa - General Physician
              </option>

              <option value="Dr. Gurung">
                Dr. Gurung - Dermatologist
              </option>

              <option value="Dr. Adhikari">
                Dr. Adhikari - Pediatrician
              </option>
            </select>


            <label>Appointment Date</label>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />


            <label>Appointment Time</label>

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />


            <label>Reason for Visit</label>

            <textarea
              placeholder="Enter your reason for appointment"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows="4"
              required
            />


            <button
              type="submit"
              className="login-btn"
            >
              Confirm Appointment
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default BookAppointment;