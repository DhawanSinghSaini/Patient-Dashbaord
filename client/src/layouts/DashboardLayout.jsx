import React from "react";
import Sidebar from "../components/Sidebar"; // Assuming Sidebar is modular

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
