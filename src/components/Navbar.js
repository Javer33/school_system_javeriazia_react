import React from "react";
import Logo from "../images/logo.jpeg";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-sm bg-dark navbar-dark shadow-sm fixed-top">
      <a className="navbar-brand d-flex align-items-center" href="#home">
        <img src={Logo} alt="Logo" width="50" height="50" className="me-2" />
        <span className="fw-bold">Bright Future School</span>
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarMenu">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="#admission">Admission</a></li>
          <li className="nav-item"><a className="nav-link" href="#faculty">Faculty</a></li>
          <li className="nav-item"><a className="nav-link" href="#vision">Vision</a></li>
          <li className="nav-item"><a className="nav-link" href="#subjects">Subjects</a></li>
          <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
