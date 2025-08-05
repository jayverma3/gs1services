import React from "react";
import { motion } from "framer-motion";
import "./Imageandtext.css";
import image1 from "../../assets/images/home-decor.jpg";
import image2 from "../../assets/images/install-west-va-pool-deck-111-stairs-stringer-drill-screw-talent.avif";
import image3 from "../../assets/images/carpenter-building-wooden-deck-600nw-418150576.webp";
import image4 from "../../assets/images/caribbean-working-traveller.jpg";

const servicesKeywords = [
  "Roofing", "Siding", "Decks", "Windows", "Gutters", 
  "Kitchen Remodel", "Bathroom Remodel", "Basement Finish", "Concrete Services"
];

const Imageandtext = () => {
  return (
    <div className="it-section">
      <div className="it-container">
        <motion.div 
          className="it-image-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img src={image1} alt="Stylish home interior" className="it-image it-image-1" />
          <img src={image2} alt="Deck construction" className="it-image it-image-2" />
          <img src={image3} alt="Carpenter building a deck" className="it-image it-image-3" />
          <img src={image4} alt="Modern living space" className="it-image it-image-4" />
        </motion.div>

        <motion.div 
          className="it-text-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="it-heading">Your Trusted Service Provider</h2>
          <p className="it-description">
            At <strong>G1 Services</strong>, we deliver top-quality solutions that enhance the beauty, functionality, and value of your property. Our dedicated team ensures excellence in every project.
          </p>
          
          <div className="it-services-grid">
            {servicesKeywords.map((service, index) => (
              <div key={index} className="it-service-tag">{service}</div>
            ))}
          </div>

          <div className="it-stats">
            <div className="it-stat-item">
              <span className="it-stat-number">18+</span>
              <span className="it-stat-label">Years of Experience</span>
            </div>
            <div className="it-stat-item">
              <span className="it-stat-number">150+</span>
              <span className="it-stat-label">Projects Completed</span>
            </div>
            <div className="it-stat-item">
              <span className="it-stat-number">50+</span>
              <span className="it-stat-label">Trusted Clients</span>
            </div>
          </div>
          
          <p className="it-closing-statement">
            Let us bring your vision to life with craftsmanship that lasts.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Imageandtext;