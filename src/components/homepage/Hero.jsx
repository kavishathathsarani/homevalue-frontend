import React from "react";
import Features from "./Features";
import { useAuth } from "../../context/AuthContext";

const Hero = () => {
    const { user } = useAuth() || {};
  return (
    <>
      <section
        className="h-screen bg-cover bg-center flex flex-col items-center justify-between text-center relative pt-30 pb-30"
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        <div className="relative z-18">
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="w-18 h-18 object-contain" 
          />
        </div>

        <div className="relative z-10 text-white px-4 max-w-5xl">
          <h1 className="text-5xl md:text-5xl font-bold leading-tight mb-6">
            Find Your Home’s True Value in Seconds
          </h1>
          <p className="text-lg md:text-xl font-medium leading-relaxed opacity-90">
            Leverage cutting-edge AI technology to get accurate home valuations instantly.
            <br className="hidden md:block" />
            Make informed real estate decisions with confidence
          </p>
        </div>

        {user && (
          <div className="relative z-10">
            <a href="/predict">
              <button className="bg-[#800000] px-12 py-4 text-xl rounded-md hover:bg-red-900 transition-colors font-bold text-white shadow-2xl cursor-pointer">
                Start Prediction
              </button>
            </a>
          </div>
        )}
      </section>

      <Features />

      <div className="w-full bg-white">
        <img
          src="/colombo.png"
          alt="Colombo Skyline"
          className="w-full h-auto object-contain block"
        />
      </div>
    </>
  );
};

export default Hero;