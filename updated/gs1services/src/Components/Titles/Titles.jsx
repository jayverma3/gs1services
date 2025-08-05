import React from "react";
import "./Titles.css";

const Titles = ({ text }) => {
  return (
    <div className="titles-container">
      <h1 className="titles-text">{text}</h1>
      <hr className="home-title-line" />
    </div>
  );
};

export default Titles;
