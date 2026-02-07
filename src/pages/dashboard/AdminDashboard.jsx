import React from "react";

const users = [
  {
    initials: "JD",
    name: "John Doe",
    email: "john.doe@email.com",
    status: "active",
    joinDate: "Jan 15, 2024",
    predictions: 23,
    premium: true,
  },
  {
    initials: "JS",
    name: "Jane Smith",
    email: "jane.smith@email.com",
    status: "inactive",
    joinDate: "Dec 8, 2023",
    predictions: 7,
    premium: false,
  },
  {
    initials: "MB",
    name: "Michael Brown",
    email: "michael.brown@email.com",
    status: "suspended",
    joinDate: "Nov 22, 2023",
    predictions: 45,
    premium: true,
  },
  {
    initials: "SW",
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    status: "active",
    joinDate: "Feb 3, 2024",
    predictions: 12,
    premium: false,
  },
  {
    initials: "DL",
    name: "David Lee",
    email: "david.lee@email.com",
    status: "active",
    joinDate: "Jan 28, 2024",
    predictions: 8,
    premium: true,
  },
];

const StatusBadge = ({ status }) => {
  const styles = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-gray-200 text-gray-600",
    suspended: "bg-red-100 text-red-700",
  };

  return (
    <span className={`px-2 py-1 text-xs rounded-full ${styles[status]}`}>
      {status}
    </span>
  );
};

const PremiumBadge = ({ premium }) => {
  return premium ? (
    <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700">
      Premium
    </span>
  ) : (
    <span className="text-gray-500 text-sm">Free</span>
  );
};

export default function AdminDashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="bg-red-700 text-white p-4 font-semibold text-lg">
          Admin Portal
        </div>

        <nav className="p-4 space-y-2">
          <button className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100">
            Overview
          </button>
          <button className="block w-full text-left px-3 py-2 rounded bg-red-700 text-white">
            Users
          </button>
          <button className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100">
            Predictions
          </button>
          <button className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100">
            Map Insights
          </button>
          <button className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100">
            Reports
          </button>
          <button className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100">
            Settings
          </button>
        </nav>

        <div className="absolute bottom-4 left-4 text-sm text-gray-500">
          <p className="cursor-pointer hover:underline">View Site</p>
          <p className="text-red-600 cursor-pointer hover:underline">Logout</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-6">
          <input
            type="text"
            placeholder="Search users by name or email..."
            className="border rounded px-4 py-2 w-96 focus:outline-none focus:ring"
          />
          <button className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800">
            + Add User
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded shadow">
          <table className="w-full text-sm">
            <thead className="border-b bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3">User</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Join Date</th>
                <th className="text-left px-4 py-3">Predictions</th>
                <th className="text-left px-4 py-3">Premium</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  
                  <td className="px-4 py-3 flex items-center gap-3">
                    <div className="w-9 h-9 flex items-center justify-center rounded-full bg-red-700 text-white text-sm font-semibold">
                      {user.initials}
                    </div>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-gray-500 text-xs">{user.email}</p>
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <StatusBadge status={user.status} />
                  </td>

                  <td className="px-4 py-3">{user.joinDate}</td>
                  <td className="px-4 py-3">{user.predictions}</td>

                  <td className="px-4 py-3">
                    <PremiumBadge premium={user.premium} />
                  </td>

                  <td className="px-4 py-3 space-x-3 text-sm">
                    <button className="text-gray-600 hover:underline">
                      Edit
                    </button>
                    <button className="text-gray-600 hover:underline">
                      View
                    </button>
                    <button className="text-red-600 hover:underline">
                      Suspend
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
          <p>Showing 1 to 5 of 97 results</p>
          <div className="space-x-2">
            <button className="px-2">Previous</button>
            <button className="px-3 py-1 bg-red-700 text-white rounded">
              1
            </button>
            <button className="px-2">2</button>
            <button className="px-2">3</button>
            <button className="px-2">Next</button>
          </div>
        </div>

      </main>
    </div>
  );
}
