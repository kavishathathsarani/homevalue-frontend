import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "../layout/Layout";
import { FiUser, FiMail, FiPhone, FiMapPin, FiTrendingUp } from "react-icons/fi";

const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function UserProfilePage() {
  const { user, token } = useAuth() || {};
  const navigate = useNavigate();
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user || !token) {
      navigate("/login");
      return;
    }
    const fetchPredictions = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/predictions/history`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setPredictions(data.data || []);
        } else {
          setError("Failed to fetch predictions");
        }
      } catch (err) {
        console.error("Error fetching predictions:", err);
        setError("Error loading predictions");
      } finally {
        setLoading(false);
      }
    };

    fetchPredictions();
  }, [user, token, navigate]);

  const handleDeletePrediction = async (id) => {
    if (!window.confirm("Delete this prediction?")) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/predictions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setPredictions(predictions.filter((p) => p._id !== id));
      } else {
        alert("Failed to delete prediction");
      }
    } catch (err) {
      console.error("Error deleting prediction:", err);
    }
  };

  const formatLKR = (val) =>
    new Intl.NumberFormat("si-LK", {
      style: "currency",
      currency: "LKR",
      maximumFractionDigits: 0,
    }).format(val);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!user) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <p className="text-gray-500">Loading...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* User Details Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Main Profile Card */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-bold text-red-800">
                  {user.fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)}
                </span>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-1">
                  {user.fullName}
                </h1>
                <p className="text-gray-500 mb-4">{user.roles?.toUpperCase() || "USER"}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <FiMail className="text-red-800" size={16} />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <FiPhone className="text-red-800" size={16} />
                    <span>{user.contactNo || "Not provided"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <FiMapPin className="text-red-800" size={16} />
                    <span>
                      {user.address?.city}, {user.address?.country}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <hr className="my-6" />

            <div className="text-sm text-gray-500 space-y-1">
              <p>
                <strong>Member Since:</strong>{" "}
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
              {user.lastLogin && (
                <p>
                  <strong>Last Login:</strong> {formatDate(user.lastLogin)}
                </p>
              )}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 font-medium">Total Predictions</span>
                <FiTrendingUp className="text-red-800" size={24} />
              </div>
              <p className="text-4xl font-bold text-red-800">{predictions.length}</p>
            </div>
          </div>
        </div>

        {/* Predictions Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Prediction History</h2>
            <p className="text-sm text-gray-500 mt-1">
              View all your property valuations
            </p>
          </div>

          {loading ? (
            <div className="px-8 py-12 text-center text-gray-500">
              Loading predictions...
            </div>
          ) : error ? (
            <div className="px-8 py-12 text-center text-red-500">{error}</div>
          ) : predictions.length === 0 ? (
            <div className="px-8 py-12 text-center text-gray-500">
              <p className="mb-2">No predictions yet</p>
              <a
                href="/predict"
                className="text-red-800 hover:text-red-700 font-medium"
              >
                Create your first prediction →
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-8 py-4 text-left text-sm font-semibold text-gray-700">
                      Location
                    </th>
                    <th className="px-8 py-4 text-left text-sm font-semibold text-gray-700">
                      Property Type
                    </th>
                    <th className="px-8 py-4 text-left text-sm font-semibold text-gray-700">
                      Details
                    </th>
                    <th className="px-8 py-4 text-right text-sm font-semibold text-gray-700">
                      Predicted Price
                    </th>
                    <th className="px-8 py-4 text-left text-sm font-semibold text-gray-700">
                      Date
                    </th>
                    <th className="px-8 py-4 text-center text-sm font-semibold text-gray-700">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {predictions.map((pred, idx) => (
                    <tr
                      key={pred._id}
                      className={`border-b border-gray-200 ${
                        idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-gray-100 transition`}
                    >
                      <td className="px-8 py-4 text-sm text-gray-900 font-medium">
                        <div>{pred.predictionInput?.city}</div>
                        <div className="text-xs text-gray-500">
                          {pred.predictionInput?.district}
                        </div>
                      </td>
                      <td className="px-8 py-4 text-sm text-gray-700">
                        {pred.predictionInput?.property_type}
                      </td>
                      <td className="px-8 py-4 text-sm text-gray-700">
                        <div className="text-xs space-y-1">
                          <div>
                            {pred.predictionInput?.bedrooms} bed •{" "}
                            {pred.predictionInput?.bathrooms} bath
                          </div>
                          <div>
                            {pred.predictionInput?.house_size_sqm} sqm •{" "}
                            {pred.predictionInput?.land_size_perch} perch
                          </div>
                          <div className="text-gray-500">
                            {pred.predictionInput?.area_type}
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-4 text-sm font-semibold text-right text-red-800">
                        {formatLKR(pred.predictedPrice)}
                      </td>
                      <td className="px-8 py-4 text-sm text-gray-600">
                        {formatDate(pred.createdAt)}
                      </td>
                      <td className="px-8 py-4 text-center">
                        <button
                          onClick={() => handleDeletePrediction(pred._id)}
                          className="text-red-600 hover:text-red-800 font-medium text-sm transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
