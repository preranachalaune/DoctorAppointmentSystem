import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", role);

    if (role === "patient") {
      navigate("/patient-dashboard");
    } else {
      navigate("/doctor-dashboard");
    }
  };

  return (
    <div className="login-page">

      <div className="login-box">

        <div className="login-icon">
          🩺
        </div>

        <h1>Doctor Appointment</h1>

        <p className="subtitle">
          Book your appointment easily
        </p>

        <div className="role-buttons">

          <button
            type="button"
            className={role === "patient" ? "active" : ""}
            onClick={() => setRole("patient")}
          >
            👤 Patient
          </button>

          <button
            type="button"
            className={role === "doctor" ? "active" : ""}
            onClick={() => setRole("doctor")}
          >
            🩺 Doctor
          </button>

        </div>

        <form onSubmit={handleLogin}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="login-btn"
          >
            Login as {role}
          </button>

        </form>

        <p className="login-footer">
          Secure & simple appointment management
        </p>

      </div>

    </div>
  );
}

export default Login;