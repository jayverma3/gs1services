import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./ServiceSubcatagoryTable.css";
import subcatagoryData from "../../serviceSubcatagory.json";

const ServiceSubcatagoryTable = ({ service }) => {
  const serviceData = subcatagoryData[service];

  if (!serviceData) {
    return <div className="sct-not-found">Content not found</div>;
  }

  const subcategories = Object.keys(serviceData);
  const [selectedSubcatagory, setSelectedSubcatagory] = useState(
    subcategories[0]
  );

  const { title, image, description, points } = serviceData[selectedSubcatagory];

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: "easeIn" } },
  };

  return (
    <div className="sct-container">
      <div className="sct-left-panel">
        <h3 className="sct-service-title">{service.charAt(0).toUpperCase() + service.slice(1)}</h3>
        <ul>
          {subcategories.map((subcatagory) => (
            <li
              key={subcatagory}
              className={`sct-tab ${
                selectedSubcatagory === subcatagory ? "active" : ""
              }`}
              onClick={() => setSelectedSubcatagory(subcatagory)}
            >
              {serviceData[subcatagory].title}
            </li>
          ))}
        </ul>
      </div>
      <div className="sct-right-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSubcatagory}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <h3 className="sct-title">{title}</h3>
            <motion.img 
              src={image} 
              alt={title} 
              className="sct-image" 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
            <div className="sct-content-wrapper">
                {description.map((item, index) => (
                  <p key={index} className="sct-description-paragraph">{item}</p>
                ))}
                {points && (
                  <ul className="sct-points">
                    {points.map((point, i) => (
                      <li key={i} className="sct-point">
                        <svg
                          className="check-icon"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              <motion.button
                className="sct-cta-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request a Free Quote
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ServiceSubcatagoryTable;
