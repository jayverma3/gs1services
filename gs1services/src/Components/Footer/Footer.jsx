import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Phone, Mail } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic
  };

  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand-section">
            <h2 className="footer-brand-tag">G1-Service</h2>
            <p className="footer-description">
              Your trusted partner in complete exterior and interior construction solutions. Quality, durability, and craftsmanship you can rely on.
            </p>
            <div className="footer-social-icons">
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook /></a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram /></a>
              <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
              <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noreferrer"><Twitter /></a>
            </div>
          </div>

          <div className="footer-links-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/listings">Projects</Link></li>
            </ul>
          </div>

          <div className="footer-contact-section">
            <h3 className="footer-heading">Contact Us</h3>
            <div className="footer-contact-item">
              <Phone size={18} />
              <span>+1 (734) 328-2118</span>
            </div>
            <div className="footer-contact-item">
              <Mail size={18} />
              <span>estimate@g-1sg.com</span>
            </div>
          </div>

          <div className="footer-newsletter-section">
            <h3 className="footer-heading">Stay Updated</h3>
            <p>Subscribe to our newsletter for updates and offers.</p>
            <form className="footer-newsletter-form" onSubmit={handleSubmit}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} G1-Service Group Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;