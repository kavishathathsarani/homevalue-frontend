import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import jsPDF from "jspdf";

const API_URL = "http://localhost:8000/predict";
const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:5001"; 


const PROPERTY_TYPES = ["Apartment", "House", "Villa"];
const AREA_TYPES = ["Urban", "Semi-Urban", "Rural"];
const AGE_OPTIONS = [
  { label: "New (< 1 year)", value: 0 },
  { label: "1–5 years", value: 3 },
  { label: "5–10 years", value: 7 },
  { label: "10–20 years", value: 15 },
  { label: "20+ years", value: 25 },
];

export default function PropertySpecs({ locationData }) {
  const { token } = useAuth() || {};
  
  const [propertyType, setPropertyType] = useState("House");
  const [areaType, setAreaType] = useState("Urban");
  const [ageIndex, setAgeIndex] = useState(0);
  const [garden, setGarden] = useState(false);
  const [parking, setParking] = useState(false);


  const [landSize, setLandSize] = useState(10);
  const [houseSize, setHouseSize] = useState(120); 
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [floors, setFloors] = useState(1);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [savingPrediction, setSavingPrediction] = useState(false);
  const [savedMessage, setSavedMessage] = useState(null);

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setSavedMessage(null);

    const payload = {
      property_type: propertyType,
      district: locationData?.district || "Colombo",
      city: locationData?.city || "Colombo 1",
      area_type: areaType,
      parking_available: parking ? "Yes" : "No",
      garden_or_yard: garden ? "Yes" : "No",
      land_size_perch: parseFloat(landSize),
      house_size_sqm: parseFloat(houseSize),
      bedrooms: parseInt(bedrooms),
      bathrooms: parseInt(bathrooms),
      floors: parseInt(floors),
      age_years: AGE_OPTIONS[ageIndex].value,
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || `Server error ${res.status}`);
      }

      const data = await res.json();
      setResult(data.predicted_price_LKR);

      if (token) {
        await savePredictionToBackend(payload, data.predicted_price_LKR);
      }
    } catch (e) {
      setError(e.message || "Failed to connect to prediction server.");
    }

    setLoading(false);
  };

  const savePredictionToBackend = async (predictionInput, predictedPrice) => {
    setSavingPrediction(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/predictions/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          predictionInput,
          predictedPrice,
        }),
      });

      if (res.ok) {
        setSavedMessage("✓ Prediction saved to your history");
      } else {
        console.warn("Failed to save prediction to backend");
      }
    } catch (err) {
      console.warn("Error saving prediction:", err);
    } finally {
      setSavingPrediction(false);
    }
  };

  const downloadPDF = async () => {
    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 15;
      let yPosition = margin;

  
      pdf.setTextColor(200, 0, 0); 
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(24);
      pdf.text("HomeValue Prediction Report", pageWidth / 2, yPosition, { align: "center" });

      yPosition += 15;


      pdf.setDrawColor(200, 0, 0);
      pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 8;


      pdf.setTextColor(200, 0, 0);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(18);
      pdf.text("Estimated Property Value", margin, yPosition);
      yPosition += 10;

      pdf.setFontSize(28);
      pdf.text(formatLKR(result), margin, yPosition);
      yPosition += 15;

      pdf.setTextColor(0, 0, 0);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);
      const location = `${locationData?.city || "Colombo 1"}, ${locationData?.district?.replace(/([A-Z])/g, " $1").trim() || "Colombo"}`;
      pdf.text(location, margin, yPosition);
      yPosition += 8;


      pdf.setDrawColor(200, 0, 0);
      pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;

      pdf.setTextColor(200, 0, 0);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(13);
      pdf.text("Property Details", margin, yPosition);
      yPosition += 8;

      pdf.setTextColor(0, 0, 0);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);

      const specs = [
        ["Property Type", propertyType],
        ["Area Type", areaType],
        ["Bedrooms", bedrooms.toString()],
        ["Bathrooms", bathrooms.toString()],
        ["Land Size", `${landSize} perches`],
        ["House Size (Floor Area)", `${houseSize} sqm`],
        ["Number of Floors", floors.toString()],
        ["House Age", AGE_OPTIONS[ageIndex].label],
        ["Garden / Yard", garden ? "Yes" : "No"],
        ["Parking Available", parking ? "Yes" : "No"],
      ];

      const colWidth = (pageWidth - 2 * margin) / 2;

      specs.forEach((spec, index) => {
        if (index % 2 === 0) {
          pdf.setFont("helvetica", "bold");
          pdf.text(spec[0] + ":", margin, yPosition);
          pdf.setFont("helvetica", "normal");
          pdf.text(spec[1], margin + 50, yPosition);

          if (index + 1 < specs.length) {
            const nextSpec = specs[index + 1];
            pdf.setFont("helvetica", "bold");
            pdf.text(nextSpec[0] + ":", margin + colWidth, yPosition);
            pdf.setFont("helvetica", "normal");
            pdf.text(nextSpec[1], margin + colWidth + 50, yPosition);
          }

          yPosition += 7;
        }
      });

      yPosition += 8;

      pdf.setDrawColor(200, 0, 0);
      pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 10;

      pdf.setTextColor(150, 150, 150);
      pdf.setFont("helvetica", "italic");
      pdf.setFontSize(9);
      pdf.text("* This is a model estimate. Actual market prices may vary.", margin, yPosition);
      yPosition += 5;
      pdf.text(
        `Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
        margin,
        yPosition
      );

      pdf.save(`homevalue-prediction-${new Date().getTime()}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const formatLKR = (val) =>
    new Intl.NumberFormat("si-LK", {
      style: "currency",
      currency: "LKR",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="max-w-7xl mx-auto px-6 py-4 pb-12 animate-fadeIn">
      <div className="mb-8 px-4 py-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-green-800">
        <span className="text-2xl">✓</span>
        <div>
          <p className="font-semibold">Location & Amenities Confirmed</p>
          <p className="text-sm">Now add property specifications to get your valuation estimate</p>
        </div>
      </div>

      {locationData?.district && (
        <div className="mb-6 px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2 text-sm text-blue-800">
          <span>📍</span>
          <span>
            <strong>
              {locationData.city}, {locationData.district.replace(/([A-Z])/g, " $1").trim()}
            </strong>
          </span>
        </div>
      )}

      <h1 className="text-2xl font-semibold text-center text-red-800 mb-8">
        Add Property Specifications
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">        <div className="bg-white shadow rounded-xl p-8">
          <h2 className="font-semibold mb-1">Property Details</h2>
          <p className="text-sm text-gray-500 mb-6">Basic information</p>

          <div className="space-y-5">
            <SelectField
              label="Property Type"
              value={propertyType}
              onChange={setPropertyType}
              options={PROPERTY_TYPES}
            />
            <SelectField
              label="Area Type"
              value={areaType}
              onChange={setAreaType}
              options={AREA_TYPES}
            />
            <div>
              <label className="block text-sm mb-1 font-medium">House Age</label>
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-800"
                value={ageIndex}
                onChange={(e) => setAgeIndex(parseInt(e.target.value))}
              >
                {AGE_OPTIONS.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <ToggleField label="Garden / Yard" value={garden} setValue={setGarden} />
            <ToggleField label="Parking Available" value={parking} setValue={setParking} />
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-8">
          <h2 className="font-semibold mb-6">Property Specifications</h2>

          <SliderField
            label="Land Size"
            value={landSize}
            min={1}
            max={100}
            unit="perches"
            setValue={setLandSize}
          />
          <SliderField
            label="House Size (Floor Area)"
            value={houseSize}
            min={30}
            max={1000}
            unit="sqm"
            setValue={setHouseSize}
          />
          <SliderField
            label="Bedrooms"
            value={bedrooms}
            min={1}
            max={8}
            setValue={setBedrooms}
          />
          <SliderField
            label="Bathrooms"
            value={bathrooms}
            min={1}
            max={6}
            setValue={setBathrooms}
          />
          <SliderField
            label="Floors"
            value={floors}
            min={1}
            max={4}
            setValue={setFloors}
          />
        </div>
      </div>

      <div className="flex flex-col items-center mt-10 gap-4">
        <button
          onClick={handlePredict}
          disabled={loading}
          className="bg-red-800 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-12 py-3 rounded-lg shadow font-medium transition flex items-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
              </svg>
              Predicting…
            </>
          ) : (
            "Predict Price"
          )}
        </button>

 
        {error && (
          <div className="w-full max-w-md bg-red-50 border border-red-200 rounded-lg px-5 py-4 text-sm text-red-700">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result !== null && (
          <div className="w-full max-w-lg">
            <div
              id="prediction-report"
              className="bg-white border-2 border-red-800 rounded-xl shadow-lg px-8 py-6 text-center"
            >
              <p className="text-sm text-gray-500 mb-1 uppercase tracking-wide">Estimated Property Value</p>
              <p className="text-4xl font-bold text-red-800">{formatLKR(result)}</p>
              <p className="text-xs text-gray-400 mt-2">
                {locationData?.city && `${locationData.city}, `}
                {locationData?.district?.replace(/([A-Z])/g, " $1").trim()} • {propertyType} •{" "}
                {bedrooms} bed {bathrooms} bath
              </p>
              <p className="text-xs text-gray-300 mt-3">
                * This is a model estimate. Actual market prices may vary.
              </p>

              <div className="mt-6 pt-6 border-t border-gray-200 text-left space-y-2 text-xs">
                <h3 className="font-semibold text-gray-700 text-center mb-3">Property Specifications</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-gray-600">Property Type:</span>
                    <p className="font-medium text-gray-900">{propertyType}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Area Type:</span>
                    <p className="font-medium text-gray-900">{areaType}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Bedrooms:</span>
                    <p className="font-medium text-gray-900">{bedrooms}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Bathrooms:</span>
                    <p className="font-medium text-gray-900">{bathrooms}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Land Size:</span>
                    <p className="font-medium text-gray-900">{landSize} perches</p>
                  </div>
                  <div>
                    <span className="text-gray-600">House Size:</span>
                    <p className="font-medium text-gray-900">{houseSize} sqm</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Floors:</span>
                    <p className="font-medium text-gray-900">{floors}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Age:</span>
                    <p className="font-medium text-gray-900">{AGE_OPTIONS[ageIndex].label}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Garden/Yard:</span>
                    <p className="font-medium text-gray-900">{garden ? "Yes" : "No"}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Parking:</span>
                    <p className="font-medium text-gray-900">{parking ? "Yes" : "No"}</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-gray-600">Generated: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</p>
                </div>
              </div>

              {savedMessage && (
                <p className="text-xs text-green-600 mt-3 font-medium">{savedMessage}</p>
              )}
              {savingPrediction && (
                <p className="text-xs text-blue-600 mt-3">Saving to history...</p>
              )}
            </div>

            <div className="flex gap-3 mt-4 justify-center">
              <button
                onClick={downloadPDF}
                className="bg-red-800 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center gap-2"
              >
                📄 Download Report (PDF)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


const SelectField = ({ label, value, onChange, options }) => (
  <div>
    <label className="block text-sm mb-1 font-medium">{label}</label>
    <select
      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-800"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const ToggleField = ({ label, value, setValue }) => (
  <div className="flex justify-between items-center">
    <span className="text-sm font-medium">{label}</span>
    <div
      onClick={() => setValue(!value)}
      className={`w-11 h-6 rounded-full cursor-pointer transition-colors relative ${
        value ? "bg-red-800" : "bg-gray-300"
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow transition-all ${
          value ? "right-0.5" : "left-0.5"
        }`}
      />
    </div>
  </div>
);

const SliderField = ({ label, value, min, max, unit, setValue }) => (
  <div className="mb-6">
    <div className="flex justify-between text-sm mb-1">
      <span className="font-medium">{label}</span>
      <span className="text-red-800 font-semibold">
        {value}
        {unit ? ` ${unit}` : ""}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={1}
      value={value}
      onChange={(e) => setValue(parseInt(e.target.value))}
      className="w-full accent-red-800"
    />
    <div className="flex justify-between text-xs text-gray-400 mt-0.5">
      <span>{min}</span>
      <span>{max}+</span>
    </div>
  </div>
);