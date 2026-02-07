import { FaFlag } from "react-icons/fa";

const cities = [
  { name: "Colombo 5", price: "Rs 8.5M", growth: "+10%" },
  { name: "Kadawatha", price: "Rs 7.5M", growth: "+9%" },
  { name: "Nugegoda", price: "Rs 6.5M", growth: "+8%" }
];

const MostExpensiveCities = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      
      <div className="text-center mb-6">
        <h2 className="font-semibold flex items-center justify-center gap-2">
          <FaFlag className="text-red-800" />
          Which Cities Are Most Expensive?
        </h2>
        <p className="text-sm text-gray-500">
          Compare average house prices in major Pakistani cities
        </p>
      </div>


      <div className="space-y-4">
        {cities.map((city) => (
          <CityCard key={city.name} {...city} />
        ))}
      </div>
    </div>
  );
};

const CityCard = ({ name, price, growth }) => (
  <div className="bg-white border rounded-xl px-6 py-4 flex items-center justify-between shadow-sm">
    <div>
      <p className="font-medium">{name}</p>
      <p className="text-sm text-gray-600">{price}</p>
    </div>

    <div className="text-right">
      <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
        {growth}
      </span>
      <p className="text-xs text-gray-400 mt-1">This Year</p>
    </div>
  </div>
);

export default MostExpensiveCities;
