import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import DashboardLayout from "./layouts/DashboardLayout";
import Reports from "./pages/Reports";
import Credit from "./pages/Credit";
import Stats from "./pages/Stats";
import Insurance from "./pages/Insurance";
import Prescriptions from "./pages/Prescriptions";
import Consultant from "./pages/Consultant";
import Appointment from "./pages/Appointment";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <DashboardLayout>
              <div className="text-xl font-semibold">Welcome to the Dashboard</div>
            </DashboardLayout>
          }
        />
        <Route
          path="/dashboard/reports"
          element={
            <DashboardLayout>
              <Reports />
            </DashboardLayout>
          }
        />
        <Route
          path="/dashboard/credit"
          element={
            <DashboardLayout>
              <Credit />
            </DashboardLayout>
          }
        />
        <Route
          path="/dashboard/stats"
          element={
            <DashboardLayout>
              <Stats />
            </DashboardLayout>
          }
        />
        <Route
          path="/dashboard/insurance"
          element={
            <DashboardLayout>
              <Insurance />
            </DashboardLayout>
          }
        />
        <Route
          path="/dashboard/prescriptions"
          element={
            <DashboardLayout>
              <Prescriptions />
            </DashboardLayout>
          }
        />
        <Route
          path="/dashboard/consultant"
          element={
            <DashboardLayout>
              <Consultant />
            </DashboardLayout>
          }
        />
        <Route
          path="/dashboard/appointment"
          element={
            <DashboardLayout>
              <Appointment />
            </DashboardLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
