import { FaSchool, FaHospital, FaBus, FaShoppingCart } from "react-icons/fa";
import { FiPlus, FiMinus } from "react-icons/fi";

const LocationFinder = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <div className="bg-white rounded-xl shadow p-8">
        <h2 className="text-lg font-semibold mb-6">
          Find Your Property Location
        </h2>

        <div className="space-y-5">
          <div>
            <label className="block text-sm mb-1">District</label>
            <select className="w-full border rounded-lg px-3 py-2 text-sm">
              <option>Select district</option>
              <option>Colombo</option>
              <option>Gampaha</option>
              <option>Kandy</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">City</label>
            <select className="w-full border rounded-lg px-3 py-2 text-sm">
              <option>Select city first</option>
            </select>
          </div>

          <p className="text-xs text-gray-500 text-center mt-6">
            Press the button below to mark the address in the map
          </p>

          <button className="w-full bg-red-800 hover:bg-red-700 text-white py-2 rounded-lg mt-4 transition">
            Locate
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-8">
        <h2 className="text-lg font-semibold">
          Location & Nearby Amenities
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Explore schools, hospitals, transport, and FoodCity locations.
        </p>

        <div className="relative h-64 rounded-lg bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center mb-6">
          <span className="absolute text-xs text-gray-500 bottom-3 left-3">
            Sri Lanka
          </span>

          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <ZoomBtn><FiPlus /></ZoomBtn>
            <ZoomBtn><FiMinus /></ZoomBtn>
          </div>

          <div className="bg-white px-3 py-1 rounded-md text-xs shadow">
            Selected Location
          </div>
        </div>

     
        <h3 className="font-semibold mb-3">Nearby Amenities</h3>
        <div className="grid grid-cols-2 gap-4">
          <Amenity icon={<FaSchool />} label="Schools" count={2} color="bg-green-100 text-green-600" />
          <Amenity icon={<FaHospital />} label="Hospitals" count={2} color="bg-red-100 text-red-600" />
          <Amenity icon={<FaBus />} label="Transport" count={2} color="bg-blue-100 text-blue-600" />
          <Amenity icon={<FaShoppingCart />} label="FoodCity" count={2} color="bg-orange-100 text-orange-600" />
        </div>
      </div>
    </div>
  );
};


const ZoomBtn = ({ children }) => (
  <div className="w-8 h-8 bg-white rounded shadow flex items-center justify-center cursor-pointer hover:bg-gray-100">
    {children}
  </div>
);

const Amenity = ({ icon, label, count, color }) => (
  <div className="flex items-center gap-3">
    <div className={`w-9 h-9 rounded-full flex items-center justify-center ${color}`}>
      {icon}
    </div>
    <span className="text-sm">
      {label} ({count})
    </span>
  </div>
);

export default LocationFinder;
