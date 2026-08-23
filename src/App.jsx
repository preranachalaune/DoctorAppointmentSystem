import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import ProtectedRoute from "./ProtectedRoute";

import PatientDashboard from "./pages/PatientDashboard";
import BookAppointment from "./pages/BookAppointment";
import History from "./pages/History";
import Availability from "./pages/Availability";

import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorAvailability from "./pages/DoctorAvailability";
import DoctorHistory from "./pages/DoctorHistory";

function App() {
  return (
    <Routes>

      {/* =========================
          LOGIN
      ========================= */}

      <Route
        path="/"
        element={<Login />}
      />


      {/* =========================
          PATIENT ROUTES
      ========================= */}

      <Route
        path="/patient-dashboard"
        element={
          <ProtectedRoute allowedRole="patient">
            <PatientDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/book-appointment"
        element={
          <ProtectedRoute allowedRole="patient">
            <BookAppointment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute allowedRole="patient">
            <History />
          </ProtectedRoute>
        }
      />

      <Route
        path="/availability"
        element={
          <ProtectedRoute allowedRole="patient">
            <Availability />
          </ProtectedRoute>
        }
      />


      {/* =========================
          DOCTOR ROUTES
      ========================= */}

      <Route
        path="/doctor-dashboard"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-appointments"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-availability"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorAvailability />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor-history"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorHistory />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;