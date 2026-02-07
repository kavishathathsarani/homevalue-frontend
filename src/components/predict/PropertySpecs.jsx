import { useState } from "react";

const PropertySpecs = () => {
  const [landSize, setLandSize] = useState(10);
  const [houseSize, setHouseSize] = useState(1500);
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [floors, setFloors] = useState(1);
  const [garden, setGarden] = useState(true);
  const [parking, setParking] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      
      {/* Header */}
      <h1 className="text-2xl font-semibold text-center text-red-800 mb-10">
        You’re All Set With Location <br />
        Continue by Adding Property Specifications
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT */}
        <div className="bg-white shadow rounded-xl p-8">
          <h2 className="font-semibold mb-4">Property Details</h2>
          <p className="text-sm text-gray-500 mb-6">Basic Information</p>

          <div className="space-y-5">
            <Select label="Property Type" options={["Apartment", "House", "Villa"]} />
            <Select label="Built Year" options={["Urban", "Semi-Urban", "Rural"]} />
            <Select label="House Age" options={["New", "1-5 years", "5-10 years", "10+ years"]} />

            <Toggle label="Garden / Yard" value={garden} setValue={setGarden} />
            <Toggle label="Parking Available" value={parking} setValue={setParking} />
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-white shadow rounded-xl p-8">
          <h2 className="font-semibold mb-6">Property Specifications</h2>

          <Slider
            label="Land Size"
            value={landSize}
            min={1}
            max={50}
            unit="perches"
            setValue={setLandSize}
          />

          <Slider
            label="House Size (Floor Area)"
            value={houseSize}
            min={500}
            max={5000}
            unit="sq ft"
            setValue={setHouseSize}
          />

          <Slider
            label="Number of Bedrooms"
            value={bedrooms}
            min={1}
            max={8}
            setValue={setBedrooms}
          />

          <Slider
            label="Number of Bathrooms"
            value={bathrooms}
            min={1}
            max={6}
            setValue={setBathrooms}
          />

          <Slider
            label="Number of Floors"
            value={floors}
            min={1}
            max={4}
            setValue={setFloors}
          />
        </div>
      </div>

      {/* BUTTON */}
      <div className="flex justify-center mt-10">
        <button className="bg-red-800 hover:bg-red-700 text-white px-10 py-3 rounded-lg shadow">
          Predict Price
        </button>
      </div>
    </div>
  );
};

/* ---------- Small Components ---------- */

const Select = ({ label, options }) => (
  <div>
    <label className="block text-sm mb-1">{label}</label>
    <select className="w-full border rounded-lg px-3 py-2 text-sm">
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const Toggle = ({ label, value, setValue }) => (
  <div className="flex justify-between items-center">
    <span className="text-sm">{label}</span>
    <div
      onClick={() => setValue(!value)}
      className={`w-11 h-6 rounded-full cursor-pointer transition relative ${
        value ? "bg-red-800" : "bg-gray-300"
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition ${
          value ? "right-0.5" : "left-0.5"
        }`}
      />
    </div>
  </div>
);

const Slider = ({ label, value, min, max, unit, setValue }) => (
  <div className="mb-6">
    <div className="flex justify-between text-sm mb-1">
      <span>
        {label}: <span className="text-red-800 font-semibold">{value}{unit && ` ${unit}`}</span>
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="w-full accent-red-800"
    />
    <div className="flex justify-between text-xs text-gray-400">
      <span>{min}</span>
      <span>{max}+</span>
    </div>
  </div>
);

export default PropertySpecs;
