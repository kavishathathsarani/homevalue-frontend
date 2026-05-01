import { useState } from "react";
import Layout from "../layout/Layout";
import LocationFinder from "../components/predict/LocationFinder";
import PropertySpecs from "../components/predict/PropertySpecs";

function PredictPage() {
  // locationData: { district, city, lat, lon }
  const [locationData, setLocationData] = useState(null);
  const [amenitiesConfirmed, setAmenitiesConfirmed] = useState(false);

  return (
    <Layout>
      <LocationFinder onLocationSelect={setLocationData} onAmenitiesConfirmed={setAmenitiesConfirmed} />
      
      {!amenitiesConfirmed && locationData && (
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-6 py-4 text-center">
            <p className="text-blue-800 font-medium">
              ⬆️ Please confirm the location and nearby amenities above to proceed to property specifications
            </p>
          </div>
        </div>
      )}

      {amenitiesConfirmed && <PropertySpecs locationData={locationData} />}
    </Layout>
  );
}

export default PredictPage;