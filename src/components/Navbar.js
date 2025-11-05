import React from "react";
import { Link } from "react-router-dom";
import logo from "../images/logo.jpeg"; // Correct path for image inside src/images

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="School Logo" className="logo-img" />  {/* Use imported image */}
        <h1 className="logo-text">
          <span className="bright">Bright Future</span>{" "}
          <span className="school">School</span>
        </h1>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/our-vision">Our Vision</Link></li>
        <li><Link to="/subjects">Subjects</Link></li>
        <li><Link to="/faculty">Faculty</Link></li>
        <li><Link to="/admission">Admission</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
