import { useState } from "react";
import { HiHome } from "react-icons/hi";
import { FiUser, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-8">
      
        <div className="flex flex-col items-center mb-6">
          <div className="bg-red-800 text-white p-3 rounded-lg mb-2">
            <HiHome size={28} />
          </div>
          <h2 className="text-xl font-semibold">Sign In</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm">Username.</label>
            <div className="relative mt-1">
              <FiUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Enter your username"
                className="w-full border rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-700"
              />
            </div>
          </div>

          <div>
            <label className="text-sm">Password.</label>
            <div className="relative mt-1">
              <FiLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full border rounded-lg pl-10 pr-10 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-700"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 cursor-pointer text-gray-400"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" />
            <span>Remember me on this computer.</span>
          </div>

          <button className="w-full bg-red-800 hover:bg-red-700 text-white py-2 rounded-lg transition">
            Sign In
          </button>
        </div>

      
        <div className="text-center mt-6 text-sm">
          <p>
            Don't have an account?{" "}
            <span className="text-red-700 font-medium cursor-pointer">
              Register
            </span>
          </p>

          <p className="text-red-700 mt-2 cursor-pointer">
            ← Back to Main Site
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
