import React from "react";
import DashboardLayout from "../../layout/DashboardLayout";


export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Search users by name or email..."
          className="border rounded px-4 py-2 w-96"
        />
        <button className="bg-red-700 text-white px-4 py-2 rounded">
          + Add User
        </button>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <p className="text-gray-500">Users table goes here...</p>
      </div>
    </DashboardLayout>
  );
}
