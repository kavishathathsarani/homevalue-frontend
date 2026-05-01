import { useState, useEffect, useRef } from "react";
import { FaSchool, FaHospital, FaBus, FaShoppingCart } from "react-icons/fa";
import { FiMapPin, FiLoader } from "react-icons/fi";

// Sri Lanka district → cities mapping
const DISTRICT_CITIES = {
  Colombo: ["Colombo 1", "Colombo 3", "Colombo 5", "Colombo 7", "Dehiwala", "Mount Lavinia", "Nugegoda", "Maharagama", "Kottawa", "Kaduwela", "Kolonnawa", "Homagama", "Avissawella", "Kesbewa"],
  Gampaha: ["Gampaha", "Negombo", "Veyangoda", "Wattala", "Ja-Ela", "Katunayake", "Minuwangoda", "Mirigama", "Divulapitiya", "Attanagalla", "Biyagama", "Kelaniya", "Ragama"],
  Kalutara: ["Kalutara", "Panadura", "Horana", "Beruwala", "Aluthgama", "Matugama", "Bandaragama", "Ingiriya", "Agalawatta"],
  Kandy: ["Kandy", "Peradeniya", "Gampola", "Nawalapitiya", "Katugastota", "Wattegama", "Teldeniya", "Kundasale"],
  Matale: ["Matale", "Dambulla", "Sigiriya", "Galewela", "Rattota", "Ukuwela"],
  NuwaraEliya: ["Nuwara Eliya", "Hatton", "Talawakele", "Ginigathena", "Kotagala", "Maskeliya"],
  Galle: ["Galle", "Hikkaduwa", "Ambalangoda", "Elpitiya", "Baddegama", "Karandeniya", "Akmeemana"],
  Matara: ["Matara", "Weligama", "Dikwella", "Akuressa", "Kamburupitiya", "Morawaka"],
  Hambantota: ["Hambantota", "Tangalle", "Tissamaharama", "Ambalantota", "Weeraketiya", "Beliatta"],
  Jaffna: ["Jaffna", "Nallur", "Chavakachcheri", "Point Pedro", "Kayts", "Kopay"],
  Kilinochchi: ["Kilinochchi", "Paranthan", "Poonakary"],
  Mannar: ["Mannar", "Nanattan", "Madhu", "Murunkan"],
  Vavuniya: ["Vavuniya", "Nedunkerni", "Cheddikulam"],
  Mullaitivu: ["Mullaitivu", "Oddusuddan", "Puthukuduirippu"],
  Batticaloa: ["Batticaloa", "Kalmunai", "Valaichchenai", "Eravur", "Chenkaladi"],
  Ampara: ["Ampara", "Kalmunai", "Sainthamaruthu", "Akkaraipattu", "Mahaoya", "Uhana"],
  Trincomalee: ["Trincomalee", "Kinniya", "Mutur", "Kantalai", "Seruwila"],
  Kurunegala: ["Kurunegala", "Kuliyapitiya", "Wariyapola", "Maho", "Nikaweratiya", "Polgahawela", "Pannala", "Alawwa"],
  Puttalam: ["Puttalam", "Chilaw", "Wennappuwa", "Marawila", "Nattandiya", "Anamaduwa", "Dankotuwa"],
  Anuradhapura: ["Anuradhapura", "Medawachchiya", "Kekirawa", "Mihintale", "Eppawala", "Nochchiyagama", "Kebithigollewa"],
  Polonnaruwa: ["Polonnaruwa", "Hingurakgoda", "Medirigiriya", "Kaduruwela", "Dimbulagala"],
  Badulla: ["Badulla", "Bandarawela", "Welimada", "Haputale", "Ella", "Mahiyanganaya", "Passara"],
  Monaragala: ["Monaragala", "Wellawaya", "Bibile", "Siyambalanduwa", "Medagama"],
  Ratnapura: ["Ratnapura", "Embilipitiya", "Balangoda", "Pelmadulla", "Eheliyagoda", "Kahawatta", "Kuruwita"],
  Kegalle: ["Kegalle", "Mawanella", "Warakapola", "Rambukkana", "Galigamuwa", "Deraniyagala"],
};

// District center coordinates
const DISTRICT_COORDS = {
  Colombo: [6.9271, 79.8612],
  Gampaha: [7.0917, 79.9997],
  Kalutara: [6.5854, 79.9607],
  Kandy: [7.2906, 80.6337],
  Matale: [7.4675, 80.6234],
  NuwaraEliya: [6.9497, 80.7891],
  Galle: [6.0535, 80.2210],
  Matara: [5.9549, 80.5550],
  Hambantota: [6.1429, 81.1212],
  Jaffna: [9.6615, 80.0255],
  Kilinochchi: [9.3803, 80.3770],
  Mannar: [8.9810, 79.9044],
  Vavuniya: [8.7514, 80.4971],
  Mullaitivu: [9.2671, 80.8128],
  Batticaloa: [7.7102, 81.6924],
  Ampara: [7.2980, 81.6724],
  Trincomalee: [8.5922, 81.1977],
  Kurunegala: [7.4863, 80.3647],
  Puttalam: [8.0362, 79.8283],
  Anuradhapura: [8.3114, 80.4037],
  Polonnaruwa: [7.9403, 81.0188],
  Badulla: [6.9934, 81.0550],
  Monaragala: [6.8728, 81.3508],
  Ratnapura: [6.6828, 80.3992],
  Kegalle: [7.2513, 80.3464],
};

let leafletLoaded = false;

export default function LocationFinder({ onLocationSelect, onAmenitiesConfirmed }) {
  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);
  const markerRef = useRef(null);

  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [cities, setCities] = useState([]);
  const [locating, setLocating] = useState(false);
  const [amenities, setAmenities] = useState({ schools: 0, hospitals: 0, transport: 0, supermarkets: 0 });
  const [amenityLoading, setAmenityLoading] = useState(false);
  const [coords, setCoords] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const [amenitiesConfirmed, setAmenitiesConfirmed] = useState(false);

  useEffect(() => {
    if (leafletLoaded) { setMapReady(true); return; }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => { leafletLoaded = true; setMapReady(true); };
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!mapReady || leafletMapRef.current) return;
    const L = window.L;
    const map = L.map(mapRef.current, { zoomControl: false }).setView([7.8731, 80.7718], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);
    L.control.zoom({ position: "topright" }).addTo(map);
    leafletMapRef.current = map;
  }, [mapReady]);

  useEffect(() => {
    if (district) {
      setCities(DISTRICT_CITIES[district] || []);
      setCity("");
    }
  }, [district]);

  const handleLocate = async () => {
    if (!district || !city) return;
    setLocating(true);

    const query = `${city}, ${district}, Sri Lanka`;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`
      );
      const data = await res.json();
      if (data.length > 0) {
        const { lat, lon } = data[0];
        const newCoords = [parseFloat(lat), parseFloat(lon)];
        setCoords(newCoords);
        placeMarker(newCoords);
        fetchAmenities(newCoords);
        if (onLocationSelect) onLocationSelect({ district, city, lat: newCoords[0], lon: newCoords[1] });
      } else {
        const dc = DISTRICT_COORDS[district];
        if (dc) { setCoords(dc); placeMarker(dc); fetchAmenities(dc); }
      }
    } catch {
      const dc = DISTRICT_COORDS[district];
      if (dc) { setCoords(dc); placeMarker(dc); fetchAmenities(dc); }
    }
    setLocating(false);
  };

  const placeMarker = (latlng) => {
    const L = window.L;
    if (!leafletMapRef.current) return;
    if (markerRef.current) markerRef.current.remove();
    const icon = L.divIcon({
      className: "",
      html: `<div style="width:24px;height:24px;background:#991b1b;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 24],
    });
    markerRef.current = L.marker(latlng, { icon }).addTo(leafletMapRef.current);
    leafletMapRef.current.flyTo(latlng, 14, { duration: 1.2 });
  };

  const fetchAmenities = async ([lat, lon]) => {
    setAmenityLoading(true);
    const radius = 2000;
    const queries = {
      schools: `[out:json];node["amenity"="school"](around:${radius},${lat},${lon});out count;`,
      hospitals: `[out:json];node["amenity"~"hospital|clinic|pharmacy"](around:${radius},${lat},${lon});out count;`,
      transport: `[out:json];node["highway"="bus_stop"](around:${radius},${lat},${lon});out count;`,
      supermarkets: `[out:json];node["shop"~"supermarket|convenience"](around:${radius},${lat},${lon});out count;`,
    };

    const results = {};
    await Promise.all(
      Object.entries(queries).map(async ([key, q]) => {
        try {
          const r = await fetch("https://overpass-api.de/api/interpreter", {
            method: "POST",
            body: `data=${encodeURIComponent(q)}`,
          });
          const d = await r.json();
          results[key] = d.elements?.[0]?.tags?.total || d.elements?.length || 0;
        } catch {
          results[key] = "—";
        }
      })
    );
    setAmenities(results);
    setAmenityLoading(false);
  };

  const districts = Object.keys(DISTRICT_CITIES).sort();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow p-8">
        <h2 className="text-lg font-semibold mb-1">Find Your Property Location</h2>
        <p className="text-sm text-gray-500 mb-6">Select district and city to locate on map</p>

        <div className="space-y-5">
          <div>
            <label className="block text-sm mb-1 font-medium">District</label>
            <select
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-800"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            >
              <option value="">Select district</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d.replace(/([A-Z])/g, " $1").trim()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1 font-medium">City / Town</label>
            <select
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-800"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              disabled={!district}
            >
              <option value="">{district ? "Select city" : "Select district first"}</option>
              {cities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {coords && (
            <div className="bg-gray-50 rounded-lg px-4 py-3 text-xs text-gray-500 font-mono">
              📍 {coords[0].toFixed(5)}, {coords[1].toFixed(5)}
            </div>
          )}

          <p className="text-xs text-gray-400 text-center">
            Locating will pin the area on the map and detect nearby amenities
          </p>

          <button
            onClick={handleLocate}
            disabled={!district || !city || locating}
            className="w-full bg-red-800 hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2.5 rounded-lg transition flex items-center justify-center gap-2 font-medium"
          >
            {locating ? (
              <>
                <FiLoader className="animate-spin" size={16} /> Locating…
              </>
            ) : (
              <>
                <FiMapPin size={16} /> Locate on Map
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-8 flex flex-col">
        <h2 className="text-lg font-semibold">Location & Nearby Amenities</h2>
        <p className="text-sm text-gray-500 mb-4">
          Showing schools, hospitals, transport stops, and supermarkets within 2 km
        </p>

        <div
          ref={mapRef}
          className="rounded-lg overflow-hidden mb-5"
          style={{ height: "260px", background: "#e8f0e9" }}
        />

        <h3 className="font-semibold mb-3 text-sm">Nearby Amenities (2 km radius)</h3>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <AmenityCard
            icon={<FaSchool size={15} />}
            label="Schools"
            count={amenities.schools}
            color="bg-green-100 text-green-700"
            loading={amenityLoading}
          />
          <AmenityCard
            icon={<FaHospital size={15} />}
            label="Hospitals / Clinics"
            count={amenities.hospitals}
            color="bg-red-100 text-red-700"
            loading={amenityLoading}
          />
          <AmenityCard
            icon={<FaBus size={15} />}
            label="Bus Stops"
            count={amenities.transport}
            color="bg-blue-100 text-blue-700"
            loading={amenityLoading}
          />
          <AmenityCard
            icon={<FaShoppingCart size={15} />}
            label="Supermarkets"
            count={amenities.supermarkets}
            color="bg-orange-100 text-orange-700"
            loading={amenityLoading}
          />
        </div>

        {coords && !amenityLoading && (
          <button
            onClick={() => {
              setAmenitiesConfirmed(true);
              if (onAmenitiesConfirmed) onAmenitiesConfirmed(true);
            }}
            disabled={amenitiesConfirmed}
            className={`w-full py-2.5 rounded-lg transition font-medium ${
              amenitiesConfirmed
                ? "bg-green-100 text-green-700 cursor-default"
                : "bg-green-700 hover:bg-green-600 text-white"
            }`}
          >
            {amenitiesConfirmed ? "✓ Location & Amenities Confirmed" : "Confirm Location & Amenities"}
          </button>
        )}
      </div>
    </div>
  );
}

const AmenityCard = ({ icon, label, count, color, loading }) => (
  <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50">
    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-base font-semibold text-gray-800">
        {loading ? <span className="text-gray-400 text-sm">…</span> : count}
      </p>
    </div>
  </div>
);