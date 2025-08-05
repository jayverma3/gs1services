import React from "react";
import logo from "../../assets/logo2.png";
import { Link, useLocation } from "react-router-dom";

import "./DreamHomeSolutions.css";

const DreamHomeSolutions = () => {
  return (
    <div className="dream-home-container">
      <img src={logo} alt="Logo" className="logore" />
      <h1 className="dream-home-title">Dream Home Solutions</h1>
      <p className="dream-home-subtitle">
        Enhancing Homes with Precision Craftsmanship
      </p>
      <Link to="/contact" className="dream-home-button-link">
        <button className="dream-home-button">Contact Us</button>
      </Link>
    </div>
  );
};

export default DreamHomeSolutions;
