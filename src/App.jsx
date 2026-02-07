import React from "react";
import Hero from "./components/homepage/Hero";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PredictPage from "./pages/PredictPage";
import SignIn from "./components/Login";
import SignUp from "./components/SignUp";
import About from "./pages/About";
import Trends from "./pages/Trends";
import PredictionsPage from "./pages/dashboard/PredictionsPage";
import UsersPage from "./pages/dashboard/UsersPage";
import ReportsPage from "./pages/dashboard/ReportsPage";



export default App;
function App() {
  return (
    <Router>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/predict" element={<PredictPage />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/about" element={<About />} />
        <Route path="/trends" element={<Trends />} />
        <Route path="/dashboard" element={<UsersPage />} />
        <Route path="/predictDashboard" element={<PredictionsPage/>} />
        <Route path="/reports" element={<ReportsPage/>} />
      </Routes>

    </Router>
  );
}