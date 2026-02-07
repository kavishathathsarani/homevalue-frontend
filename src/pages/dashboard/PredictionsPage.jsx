import React from "react";
import DashboardLayout from "../../layout/DashboardLayout";

export default function PredictionsPage() {
  const stats = [
    { title: "Total Properties", value: 5 },
    { title: "Pending Sales", value: 1 },
    { title: "Sold Properties", value: 3 },
    { title: "Avg Accuracy", value: "97%" },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-2 gap-6 max-w-3xl">
        {stats.map((item, index) => (
          <div key={index} className="bg-white p-5 rounded shadow">
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h2 className="text-2xl font-semibold">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-end max-w-3xl">
        <button className="bg-red-700 text-white px-4 py-2 rounded">
          + Add Property
        </button>
      </div>
    </DashboardLayout>
  );
}
