const Features = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Smart Price Predictions
            </h3>
            <p className="text-gray-600">
              Enter property details and receive instant, AI-powered price estimates
              tailored to your location and home features.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Neighborhood Insights
            </h3>
            <p className="text-gray-600">
              Discover nearby schools, hospitals, shops, and transport
              using integrated map data.
            </p>
          </div>

        
          <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              Data-Driven Decisions
            </h3>
            <p className="text-gray-600">
              Make confident property decisions using analytics and real-time market insights.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
