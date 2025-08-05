import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./DreamHomeSolutions.css";
import backgroundImage from "../../assets/images/backcontact.jpg"; // Add a background image

const DreamHomeSolutions = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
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
    <motion.div
      className="dream-home-container"
      style={{ backgroundImage: `url(${backgroundImage})` }}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="dream-home-overlay" />
      <motion.h1 className="dream-home-title" variants={itemVariants}>
        Dream Home Solutions
      </motion.h1>
      <motion.p className="dream-home-subtitle" variants={itemVariants}>
        Enhancing Homes with Precision Craftsmanship
      </motion.p>
      <motion.div variants={itemVariants}>
        <Link to="/contact" className="dream-home-button-link">
          <motion.button
            className="dream-home-button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default DreamHomeSolutions;
