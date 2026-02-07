import React from "react";
import Sidebar from "../components/Sidebar";


export default function DashboardLayout({ children }) {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

     
      <main className="flex-1 p-8 flex justify-center">
        <div className="w-full max-w-5xl">
          {children}
        </div>
      </main>
    </div>
  );
}
