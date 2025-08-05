import React from "react";
import { Link } from "react-router-dom";
import "./OurServices.css";
import icon1 from "../../assets/icons/icons8-roof-50.png";
import icon2 from "../../assets/icons/icons8-wall-64.png";
import icon3 from "../../assets/icons/icons8-patio-50.png";
import icon4 from "../../assets/icons/icons8-window-50.png";
import icon5 from "../../assets/icons/icons8-gutter-cleaning-50.png";
import icon6 from "../../assets/icons/icons8-kitchen-50.png";
import icon7 from "../../assets/icons/output-onlinepngtools.png";
import icon8 from "../../assets/icons/output-onlinepngtools (2).png";
import icon9 from "../../assets/icons/icons8-concrete-91.png";

const services = [
  {
    icon: icon1,
    title: "ROOFING",
    description:
      "High-quality roofing solutions for protection and durability.",
    path: "/service-roof",
  },
  {
    icon: icon2,
    title: "SIDING",
    description: "Expert siding installation and repair to boost curb appeal.",
    path: "/service-siding",
  },
  {
    icon: icon3,
    title: "DECKS",
    description: "Custom-designed decks for elegant outdoor living spaces.",
    path: "/service-decks",
  },
  {
    icon: icon4,
    title: "WINDOWS",
    description: "Professional window repairs and installations for comfort.",
    path: "/service-windows",
  },
  {
    icon: icon5,
    title: "GUTTERS",
    description: "Effective gutter systems to prevent water damage.",
    path: "/service-gutters",
  },
  {
    icon: icon6,
    title: "KITCHEN",
    description: "Stunning kitchen remodels with style and functionality.",
    path: "/service-kitchen",
  },
  {
    icon: icon7,
    title: "BASEMENT",
    description: "Stunning kitchen remodels with style and functionality.",
    path: "/service-basement",
  },
  {
    icon: icon8,
    title: "BATHROOM",
    description: "Stunning kitchen remodels with style and functionality.",
    path: "/service-bathroom",
  },
  {
    icon: icon9,
    title: "CONCRETE",
    description: "Stunning kitchen remodels with style and functionality.",
    path: "/service-concrete",
  },
];

const OurServices = () => {
  return (
    <div className="os-container">
      <h2 className="os-title">Our Services</h2>
      <p className="os-subtitle">
        We offer a wide range of services to meet your needs.
      </p>
      <div className="os-services-grid">
        {services.map((service, index) => (
          <Link to={service.path} className="os-service-card-link" key={index}>
            <div className="os-service-card">
              <img
                src={service.icon}
                alt={`${service.title} icon`}
                className="os-service-icon"
              />
              <h3 className="os-service-title">{service.title}</h3>
              <p className="os-service-description">{service.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
