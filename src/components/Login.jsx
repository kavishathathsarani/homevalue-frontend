import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { HiHome } from "react-icons/hi";
import { FiUser, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/auth/signin`,
        formData
      );

      const user = res.data.data.user;
      const token = res.data.data.token;

      auth?.login(user, token);

      if (user.requiresPasswordChange) {
        navigate("/change-password");
      } else if (user.roles === "admin") {
        window.location.href = `http://localhost:5176/?token=${token}`;
      } else {
        navigate("/");
      }

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white rounded-xl shadow-lg p-8"
      >

        <div className="flex flex-col items-center mb-6">
          <div className="bg-red-800 text-white p-3 rounded-lg mb-2">
            <HiHome size={28} />
          </div>
          <h2 className="text-xl font-semibold">Sign In</h2>
        </div>

        <div className="space-y-4">

          <div>
            <label className="text-sm">Username</label>
            <div className="relative mt-1">
              <FiUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                name="username"
                onChange={handleChange}
                placeholder="Enter your username"
                className="w-full border rounded-lg pl-10 pr-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm">Password</label>
            <div className="relative mt-1">
              <FiLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full border rounded-lg pl-10 pr-10 py-2 text-sm"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 cursor-pointer text-gray-400"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </div>
            </div>
          </div>

          <button className="w-full bg-red-800 hover:bg-red-700 text-white py-2 rounded-lg transition">
            Sign In
          </button>

        </div>
      </form>
    </div>
  );
};

export default SignIn;