import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Import all components
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import OurVision from "./components/OurVision";
import Subjects from "./components/Subjects";
import Faculty from "./components/Faculty";
import Admission from "./components/Admission";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-vision" element={<OurVision />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
