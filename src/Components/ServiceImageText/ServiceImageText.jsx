import React from "react";
import "./ServiceImageText.css";
import image from "../../assets/images/home-decor.jpg"; // Update with your actual image path
const ServiceImageText = () => {
  return (
    <div className="sit-imageandtext-container">
      <div className="sit-text-content">
        <h2 className="sit-heading">Trusted Service Provider</h2>
        <p className="sit-description">
          <strong>Exceptional Services Tailored to Your Needs</strong>
          <br />
          At <strong>[Gs1 Services]</strong>, we specialize in delivering
          top-quality solutions that enhance the beauty, functionality, and
          value of your property.
          <br />
          <br />
          Our dedicated team ensures excellence in every project, offering a
          wide range of services, including:
          <ul>
            <li>
              <strong>Roofing:</strong> Reliable solutions to protect your home,
              from leak repairs to complete replacements.
              <br />
              <br />
            </li>
            <li>
              <strong>Siding:</strong> Expert installation and repair services
              to boost curb appeal and improve energy efficiency.
              <br />
              <br />
            </li>
            <li>
              <strong>Decks:</strong> Custom-designed decks that blend
              durability and elegance, perfect for outdoor living.
              <br />
              <br />
            </li>
            <li>
              <strong>Windows:</strong> Professional window repairs and
              installations to restore comfort and energy efficiency.
              <br />
              <br />
            </li>
            <li>
              <strong>Gutters:</strong> Effective gutter systems designed to
              prevent water damage and maintain your property’s integrity.
              <br />
              <br />
            </li>
            <li>
              <strong>Kitchen:</strong> Stunning kitchen designs and remodels
              that combine style, functionality, and lasting quality.
              <br />
              <br />
            </li>
            <li>
              <strong>Bath:</strong> Beautiful bathroom transformations with
              modern layouts and luxurious finishes.
              <br />
              <br />
            </li>
            <li>
              <strong>Concrete Services:</strong> High-quality concrete
              solutions for residential and commercial projects.
              <br />
              <br />
            </li>
            <li>
              <strong>Basement Finish:</strong> Smartly designed basement spaces
              tailored for comfort, productivity, or entertainment.
              <br />
              <br />
            </li>
          </ul>
          We are committed to providing exceptional craftsmanship, unmatched
          customer service, and lasting value for every client.
          <br />
          <strong>Let us help you bring your vision to life.</strong>
        </p>

        <div className="sit-stats">
          <div className="sit-stat-item">
            <span className="sit-stat-number">150+</span>
            <span className="sit-stat-label">Proven Expertise</span>
          </div>
          <div className="sit-stat-item">
            <span className="sit-stat-number">50+</span>
            <span className="sit-stat-label">Trusted Clients</span>
          </div>
        </div>
      </div>
      <div className="sit-image-content">
        <img src={image} alt="Real Estate" className="sit-image" />
      </div>
    </div>
  );
};

export default ServiceImageText;
