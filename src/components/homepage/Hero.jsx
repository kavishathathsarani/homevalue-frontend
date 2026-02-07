import React from "react";
import Features from "./Features";

const Hero = () => {
  return (
     <>
    <section
      className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-center relative"
      style={{
        backgroundImage: "url('/hero.png')",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 text-white px-4">
        <div className="flex justify-center mb-4">
          <span className="text-5xl">🏠</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Find Your Home’s True Value in Seconds
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Leverage cutting-edge AI technology to get accurate home valuations instantly.
          <br />
          Make informed real estate decisions with confidence.
        </p>
        <button className="bg-red-700 px-6 py-3 text-lg rounded hover:bg-red-600 font-semibold">
          Start Prediction
        </button>

       
      </div>
    </section>
    <Features/>

    <div className="w-full my-12">
      <img
        src="/colombo.png"
        alt="Trusted by companies"
        className="w-full h-auto object-cover"
      />
    </div>

   </>
  );
};

export default Hero;
