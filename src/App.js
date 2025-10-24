import React from "react";

// Import all components
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Admission from "./components/Admission";
import Faculty from "./components/Faculty";
import OurVision from "./components/OurVision";
import Subjects from "./components/Subjects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Import single App.css
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <Admission />
        <Faculty />
        <OurVision />
        <Subjects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
