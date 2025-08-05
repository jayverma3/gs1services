import React from "react";
import "./WhyComponent.css";

const WhyComponent = ({ title, description }) => {
  return (
    <div className="why-container">
      <h2 className="why-title">{title}</h2>
      <p className="why-description">{description}</p>
    </div>
  );
};

export default WhyComponent;
