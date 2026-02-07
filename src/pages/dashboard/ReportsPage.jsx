import React from "react";
import DashboardLayout from "../../layout/DashboardLayout";


export default function ReportsPage() {
  const stats = [
    { value: "1,247", label: "Total Predictions", color: "text-red-600" },
    { value: "342", label: "Total Users", color: "text-blue-600" },
    { value: "$485K", label: "Avg Price", color: "text-green-600" },
    { value: "Colombo", label: "Top Location", color: "text-red-700" },
    { value: "94.2%", label: "Accuracy Rate", color: "text-green-600" },
  ];

  const reports = [
    { name: "Monthly Predictions Report", type: "PDF", date: "March 2024 • 2.4 MB" },
    { name: "User Activity Summary", type: "Excel", date: "March 2024 • 1.5 MB" },
    { name: "Property Valuation Trends", type: "CSV", date: "February 2024 • 3.1 MB" },
    { name: "System Performance Report", type: "PDF", date: "February 2024 • 1.2 MB" },
    { name: "Market Analysis Q1 2024", type: "Excel", date: "January 2024 • 4.7 MB" },
    { name: "Accuracy Metrics Report", type: "CSV", date: "January 2024 • 2.9 MB" },
  ];

  return (
    <DashboardLayout>

  
      <div className="flex gap-10 mb-8 flex-wrap">
        {stats.map((stat, index) => (
          <div key={index}>
            <h2 className={`text-xl font-semibold ${stat.color}`}>
              {stat.value}
            </h2>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>


      <div className="bg-white p-5 rounded shadow mb-6 max-w-xl">
        <p className="text-sm font-medium mb-3">Date Range</p>
        <div className="flex gap-4">
          <input type="date" className="border rounded px-3 py-2 w-full" />
          <input type="date" className="border rounded px-3 py-2 w-full" />
        </div>
      </div>

      <div className="space-y-4 max-w-xl">

        <div className="bg-white p-5 rounded shadow flex justify-between items-center">
          <p className="font-medium">Prediction Data</p>
          <div className="space-x-2">
            <button className="bg-green-600 text-white px-4 py-2 rounded">
              Export CSV
            </button>
            <button className="border border-red-500 text-red-600 px-4 py-2 rounded">
              Export PDF
            </button>
          </div>
        </div>

        <div className="bg-white p-5 rounded shadow flex justify-between items-center">
          <p className="font-medium">User Activity</p>
          <div className="space-x-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Export CSV
            </button>
            <button className="border border-red-500 text-red-600 px-4 py-2 rounded">
              Export Excel
            </button>
          </div>
        </div>

        <div className="bg-white p-5 rounded shadow flex justify-between items-center">
          <p className="font-medium">Property Analytics</p>
          <div className="space-x-2">
            <button className="bg-purple-600 text-white px-4 py-2 rounded">
              Export CSV
            </button>
            <button className="border border-red-500 text-red-600 px-4 py-2 rounded">
              Export PDF
            </button>
          </div>
        </div>

      </div>


      <div className="bg-white p-6 rounded shadow mt-8 max-w-xl">
        <h3 className="font-semibold mb-4">Recent Reports</h3>

        <div className="space-y-4">
          {reports.map((report, index) => (
            <div key={index} className="flex justify-between items-center border-b pb-2">
              <div>
                <p className="font-medium">{report.name}</p>
                <p className="text-xs text-gray-500">{report.date}</p>
              </div>

              <div className="text-sm">
                <span className="text-red-600 mr-3">{report.type}</span>
                <button className="text-red-600 hover:underline">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </DashboardLayout>
  );
}
