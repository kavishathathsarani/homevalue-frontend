import React from 'react';

const Features = () => {
  return (
    <section className="bg-gray-50/50 py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 gap-y-16 items-stretch">
          
          <FeatureCard 
            title="Smart Price Predictions" 
            description="Enter property details and receive instant, AI-powered price estimates tailored to your location and home features." 
            image="/prediction.png" 
          />

          <FeatureCard 
            title="Neighborhood Insights" 
            description="Discover nearby schools, hospitals, shops, and transport with Google Maps." 
            image="/neighborhood.png" 
          />

          <FeatureCard 
            title="Data-Driven Decisions" 
            description="Leverage real-time market trends to make informed investment choices with confidence." 
            image="/decisions.png" 
          />

        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ title, description, image }) => (
  <div className="group relative bg-white rounded-3xl p-12 text-center flex flex-col items-center border-2 border-[#7A0000]/10 shadow-sm transition-all duration-500 ease-out hover:scale-[1.05] hover:-translate-y-4 hover:border-[#7A0000] hover:shadow-[0_30px_60px_rgba(122,0,0,0.12)]">
    
    <div className="absolute inset-2 rounded-[2rem] border border-transparent group-hover:border-[#7A0000]/5 transition-all duration-700 pointer-events-none"></div>

    <div className="relative z-10">
      <div className="flex justify-center mb-8 transition-transform duration-500 group-hover:scale-110">
        <img 
          src={image} 
          alt={title} 
          className="w-28 h-28 object-contain filter drop-shadow-lg" 
        />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-5 group-hover:text-[#7A0000] transition-colors duration-300">
        {title}
      </h3>
      
      <p className="text-gray-500 text-base leading-relaxed group-hover:text-gray-700">
        {description}
      </p>
    </div>
  </div>
);

export default Features;