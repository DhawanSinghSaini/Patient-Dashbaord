import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import reportIcon from "../assets/report.png";
import creditIcon from "../assets/credit.png";
import statsIcon from "../assets/stats.png";
import insuranceIcon from "../assets/insurance.png";
import prescriptionIcon from "../assets/prescription.png";
import botIcon from "../assets/bot.png";
import appointmentIcon from "../assets/appointment.png";

const Sidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();

  const navItems = [
  { path: "/dashboard/reports", icon: reportIcon, label: "Health Report History" },
  { path: "/dashboard/credit", icon: creditIcon, label: "Health Credit" },
  { path: "/dashboard/stats", icon: statsIcon, label: "Health Stats" },
  { path: "/dashboard/insurance", icon: insuranceIcon, label: "Insurance" },
  { path: "/dashboard/prescriptions", icon: prescriptionIcon, label: "Prescriptions" },
  { path: "/dashboard/consultant", icon: botIcon, label: "AI Consultant" },
  { path: "/dashboard/appointment", icon: appointmentIcon, label: "Book Appointment" },
];


  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <aside className="w-72 h-screen bg-gradient-to-br from-[#0a1f44] to-[#001f3f] text-white shadow-lg p-6 flex flex-col justify-between">
      {/* Top Section */}
      <div>
        <h2 className="text-xl font-semibold mb-6">Health Dashboard</h2>
        <nav className="flex flex-col gap-2">
          {navItems.map(({ path, icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-2 rounded-md text-md font-medium transition ${
                currentPath === path
                  ? "bg-white text-[#0a1f44]"
                  : "hover:bg-white hover:text-[#0a1f44] text-white"
              }`}
            >
              <img src={icon} alt={label} className="w-6 h-6" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="pt-6 mt-10 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="w-full mb-3 text-center px-4 py-2 bg-red-500 text-white font-medium rounded-md hover:bg-red-600 transition"
        >
          🔓 Sign Out
        </button>
        <div className="text-xl text-center text-white font-semibold">
          Oeja SwasthSetu
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
