import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  Fence,
  Armchair,
  Frame,
  Droplets,
  ChefHat,
  Warehouse,
  Bath,
  Layers,
  Thermometer,
} from "lucide-react";
import "./OurServices.css";

// Import background images for each service
import roofingImg from "../../assets/images/back.jpg";
import sidingImg from "../../assets/images/back.jpg";
import decksImg from "../../assets/images/back.jpg";
import windowsImg from "../../assets/images/back.jpg";
import guttersImg from "../../assets/images/back.jpg";
import kitchenImg from "../../assets/images/back.jpg";
import basementImg from "../../assets/images/back.jpg";
import bathroomImg from "../../assets/images/back.jpg";
import concreteImg from "../../assets/images/back.jpg";
import insulationImg from "../../assets/images/back.jpg";

const services = [
  {
    icon: <Home />,
    title: "ROOFING",
    description:
      "High-quality roofing solutions for protection and durability.",
    path: "/service-roof",
    bgImage: roofingImg,
  },
  {
    icon: <Thermometer />,
    title: "INSULATION",
    description:
      "Expert insulation services for energy efficiency and comfort.",
    path: "/service-insulation",
    bgImage: insulationImg,
  },
  {
    icon: <Fence />,
    title: "SIDING",
    description: "Expert siding installation and repair to boost curb appeal.",
    path: "/service-siding",
    bgImage: sidingImg,
  },
  {
    icon: <Armchair />,
    title: "DECKS",
    description: "Custom-designed decks for elegant outdoor living spaces.",
    path: "/service-decks",
    bgImage: decksImg,
  },
  {
    icon: <Frame />,
    title: "WINDOWS",
    description: "Professional window repairs and installations for comfort.",
    path: "/service-windows",
    bgImage: windowsImg,
  },
  {
    icon: <Droplets />,
    title: "GUTTERS",
    description: "Effective gutter systems to prevent water damage.",
    path: "/service-gutters",
    bgImage: guttersImg,
  },
  {
    icon: <ChefHat />,
    title: "KITCHEN",
    description: "Stunning kitchen remodels with style and functionality.",
    path: "/service-kitchen",
    bgImage: kitchenImg,
  },
  {
    icon: <Warehouse />,
    title: "BASEMENT",
    description: "Transform your basement into a valuable living space.",
    path: "/service-basement",
    bgImage: basementImg,
  },
  {
    icon: <Bath />,
    title: "BATHROOM",
    description: "Modern and elegant bathroom renovation services.",
    path: "/service-bathroom",
    bgImage: bathroomImg,
  },
  {
    icon: <Layers />,
    title: "CONCRETE",
    description: "Durable and customized concrete work for any need.",
    path: "/service-concrete",
    bgImage: concreteImg,
  },
];

// Variants for the grid container to orchestrate the animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // This will apply a delay to each child animation
    },
  },
};

// Variants for each card
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

const OurServices = () => {
  return (
    <div className="os-container">
      <motion.h2
        className="os-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Our Services
      </motion.h2>
      <motion.p
        className="os-subtitle"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        We offer a wide range of services to meet your needs.
      </motion.p>

      {/* The grid container now controls the animation */}
      <motion.div
        className="os-services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} // Trigger when 10% of the grid is visible
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={cardVariants} // Children use their own variants, but are triggered by the parent
          >
            <Link to={service.path} className="os-service-card-link">
              <motion.div
                className="os-service-card"
                style={{ "--bg-image": `url(${service.bgImage})` }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="os-card-content">
                  <div className="os-service-icon">{service.icon}</div>
                  <h3 className="os-service-title">{service.title}</h3>
                  <p className="os-service-description">
                    {service.description}
                  </p>
                  <span className="os-read-more">Learn More</span>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default OurServices;
