import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./ServiceComponent.css";
import basement from "../../assets/images/basement.jpg";
import clock from "../../assets/images/siding.png";
import roofing from "../../assets/images/roof.jpg";
const services = [
  {
    id: 1,
    title: "Basement Finishing & Remodeling",
    description:
      "Transform your basement into a beautiful, functional living space with our expert finishing and remodeling services. From cozy family rooms to home offices or entertainment areas, we bring your vision to life with quality craftsmanship and attention to detail.",
    image: basement,
  },
  {
    id: 2,
    title: "Siding Installation & Repair",
    description:
      "Protect and enhance your home's exterior with our professional siding installation and repair services. We offer durable, weather-resistant solutions that improve curb appeal while increasing energy efficiency and value.",
    image: clock,
  },
  {
    id: 3,
    title: "Roofing Services",
    description:
      "Ensure your home stays safe and secure with our expert roofing services. From new installations to repairs and replacements, we provide durable, weatherproof solutions tailored to your needs and built to last. ",
    image: roofing,
  },
];

const ServiceComponent = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <motion.section
      className="sc-image-text-container"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.h2
        className="main-heading"
        variants={cardVariants}
      >
        Comprehensive Property Services
      </motion.h2>
      <motion.p
        className="subheading"
        variants={cardVariants}
      >
        Offering expert real estate and property services in Livonia, MI 48150,
        USA.
      </motion.p>
      <motion.div
        className="sc-cards-container"
        variants={containerVariants}
      >
        {services.map(({ id, title, description, image }) => (
          <motion.div
            key={id}
            className="card"
            variants={cardVariants}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="card-image-wrapper">
              <img src={image} alt={title} className="card-image" />
            </div>
            <div className="card-text">
              <h3 className="card-title">{title}</h3>
              <p className="card-description">{description}</p>
              <a href="#" className="card-link">
                Learn More &rarr;
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default ServiceComponent;
