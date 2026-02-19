import React from 'react';
import Layout from '../layout/Layout';

function About() {
  return (
    <Layout>
      <div className="flex flex-col items-center bg-white min-h-screen">
        <div className="w-full pt-10 pb-6 flex flex-col items-center">
          <h1 className="text-4xl font-bold text-[#74100d] mb-8">
            About HomeValue
          </h1>

          <div className="relative w-full flex flex-col items-center">
            <div className="z-20 bg-white shadow-2xl rounded-lg p-12 max-w-4xl mx-auto border border-gray-100 text-center -mb-24">
              <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light">
                HomeValue Predictor is an AI-powered platform designed to help Sri Lankans
                estimate accurate house prices instantly. By analyzing property details, location,
                and nearby facilities, we provide smarter insights for buyers, sellers, and
                investors. Our goal is to make real estate decisions easier, faster, and more
                reliable
              </p>
            </div>

            <div 
              className="w-full h-[550px] bg-bottom bg-no-repeat bg-contain"
              style={{ 
                backgroundImage: 'url("/colombo.png")',
                backgroundColor: '#f8f9fa'
              }}
            ></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default About;