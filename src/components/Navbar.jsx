import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-5.5 w-auto object-contain" />
          <h1 className="text-2xl font-bold text-red-900 tracking-tight leading-none">HomeValue</h1>
        </div>
        <ul className="flex gap-8 text-gray-700 font-medium">
          <li><a href="/" className="hover:text-red-700">Home</a></li>
          <li><a href="/about" className="hover:text-red-700">About</a></li>
          <li><a href="/predict" className="hover:text-red-700">Predict</a></li>
          <li><a href="/trends" className="hover:text-red-700">Trends</a></li>
        </ul>
        <div className="flex gap-3">
          <a href="/login">
            <button className="border-2 border-red-800 text-red-800 px-6 py-2 rounded font-semibold hover:bg-red-50 transition cursor-pointer">
              Login
            </button>
          </a>
          <a href="/signup">
            <button className="bg-red-800 text-white px-6 py-2 rounded font-semibold hover:bg-red-700 transition cursor-pointer">
              Sign Up
            </button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;