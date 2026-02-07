import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Overview", path: "/" },
    { name: "Users", path: "/dashboard" },
    { name: "Predictions", path: "/predictDashboard" },
    { name: "Map Insights", path: "/map" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <aside className="w-64 bg-white border-r h-screen">
      <div className="bg-red-700 text-white p-4 font-semibold text-lg">
        Admin Portal
      </div>

      <nav className="p-4 space-y-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-3 py-2 rounded text-sm ${
              location.pathname === item.path
                ? "bg-red-700 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-4 left-4 text-sm text-gray-500">
        <p className="cursor-pointer hover:underline">View Site</p>
        <p className="text-red-600 cursor-pointer hover:underline">
          Logout
        </p>
      </div>
    </aside>
  );
}
