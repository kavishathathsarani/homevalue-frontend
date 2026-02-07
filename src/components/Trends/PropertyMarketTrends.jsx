import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { FaHome, FaChartLine, FaClock } from "react-icons/fa";

const data = [
  { month: "Apr", value: 180 },
  { month: "May", value: 220 },
  { month: "Jun", value: 260 },
  { month: "Jul", value: 290 },
  { month: "Aug", value: 330 },
  { month: "Sep", value: 380 }
];

const PropertyMarketTrends = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
            <div className="text-center mb-10">
        <h2 className="text-xl font-semibold flex items-center justify-center gap-2">
          <FaChartLine className="text-red-800" />
          Property Market Trends
        </h2>
        <p className="text-sm text-gray-500">
          Simple insights to help you understand the real estate market
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard
          icon={<FaHome />}
          title="Average Price"
          value="Rs 5.1M"
          badge="Going Up"
          badgeColor="bg-green-100 text-green-700"
        />

        <StatCard
          icon={<FaChartLine />}
          title="Houses Sold"
          value="380"
          badge="+25% More"
          badgeColor="bg-green-100 text-green-700"
        />

        <StatCard
          icon={<FaClock />}
          title="Time to Sell"
          value="45 Days"
          badge="Steady"
          badgeColor="bg-yellow-100 text-yellow-700"
        />
      </div>
      <div className="bg-white shadow rounded-xl p-6">
        <div className="mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <FaHome className="text-red-800" />
            Are More Houses Selling?
          </h3>
          <p className="text-sm text-gray-500">
            Yes! Sales are increasing month by month.
          </p>
        </div>

        <h2 className="text-2xl font-bold">
          380 Properties{" "}
          <span className="text-sm text-green-600 font-normal">
            ↑ +25% more sales than April
          </span>
        </h2>

        <div className="h-64 mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#7f1d1d" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, badge, badgeColor }) => (
  <div className="border border-red-200 rounded-xl p-5 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="text-red-800 text-xl">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="font-semibold">{value}</h3>
      </div>
    </div>
    <span className={`text-xs px-3 py-1 rounded-full ${badgeColor}`}>
      {badge}
    </span>
  </div>
);

export default PropertyMarketTrends;
