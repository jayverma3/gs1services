import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import './ContactCard.css';

const ContactCard = () => {
  return (
    <motion.div 
      className="cc-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="cc-container">
        <div className="cc-text-content">
          <h2 className="cc-title">Have a Project in Mind?</h2>
          <p className="cc-description">
            Let's build something great together. Reach out to us for a free, no-obligation estimate and expert consultation.
          </p>
          <div className="cc-contact-info">
            <a href="tel:+17343282118" className="cc-contact-item">
              <Phone size={20} />
              <span>+1 (734) 328-2118</span>
            </a>
            <a href="mailto:estimate@g-1sg.com" className="cc-contact-item">
              <Mail size={20} />
              <span>estimate@g-1sg.com</span>
            </a>
          </div>
        </div>
        <div className="cc-action-area">
          <Link to="/contact" className="cc-cta-button">
            <span>Request a Free Estimate</span>
            <ArrowRight size={24} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactCard;