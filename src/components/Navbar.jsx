import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative z-10">
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="w-12 h-12 object-contain" 
          />
          </div>
          <h1 className="text-[3rem] leading-none font-bold text-red-800">HomeValue</h1>
        </div>
        {(() => {
          const { user } = useAuth() || {};
          return (
            <ul className="flex gap-8 text-gray-700 font-medium">
              <li><a href="/" className="hover:text-red-700">Home</a></li>
              <li><a href="/about" className="hover:text-red-700">About</a></li>
              {user && <li><a href="/predict" className="hover:text-red-700">Predict</a></li>}
             
            </ul>
          )
        })()}
        <div className="flex gap-3">
          {(() => {
            const { user, logout } = useAuth() || {};
            const navigate = useNavigate();

            const handleLogout = async () => {
              await logout();
              navigate('/');
            };

            if (user) {
              return (
                <div className="flex gap-3">
                  <a href="/profile">
                    <button className="bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold transition cursor-pointer">
                      👤 Profile
                    </button>
                  </a>
                  <button onClick={handleLogout} className="border-2 border-red-800 text-red-800 px-4 py-2 rounded font-semibold hover:bg-red-50 transition cursor-pointer">
                    Logout
                  </button>
                </div>
              );
            }

            return (
              <a href="/login">
                <button className="border-2 border-red-800 text-red-800 px-6 py-2 rounded font-semibold hover:bg-red-50 transition cursor-pointer">
                  Login
                </button>
              </a>
            );
          })()}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
