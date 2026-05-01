import React from "react";
import Hero from "./components/homepage/Hero";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PredictPage from "./pages/PredictPage";
import SignIn from "./components/Login";
import SignUp from "./components/SignUp";
import ChangePassword from "./components/ChangePassword";
import About from "./pages/About";
import Trends from "./pages/Trends";
import UserProfilePage from "./pages/UserProfilePage";




export default App;
function App() {
  return (
    <Router>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/predict" element={<PredictPage />} />
        <Route path="/profile" element={<UserProfilePage />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/about" element={<About />} />
        <Route path="/trends" element={<Trends />} />
      </Routes>

    </Router>
  );
}