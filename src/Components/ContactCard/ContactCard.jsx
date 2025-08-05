import React, { useState } from "react";
import "./ContactCard.css";
import contactImage from "../../assets/images/backcontact.jpg"; 

const ContactCard = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    service: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section className="contact-us-card-container">
      <div className="text-section">
        <h2>Contact Us</h2>
        <p>
          Get in touch for Property services. <br />
        </p>
      </div>
      <form className="form-section" onSubmit={handleSubmit}>
        <label htmlFor="fullName">Full Name</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
        />
        <label htmlFor="email">Your Email Address*</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <label htmlFor="phoneNumber">Phone Number</label>
        <input
          type="tel"
          id="phoneNumber"
          name="phoneNumber"
          placeholder="Enter your phone number"
          value={formData.phoneNumber}
          onChange={handleChange}
        />
        <label htmlFor="address">Address</label>
        <input
          type="text"
          id="address"
          name="address"
          placeholder="Enter your address"
          value={formData.address}
          onChange={handleChange}
        />
        <label htmlFor="service">Service of Interest</label>
        <input
          type="text"
          id="service"
          name="service"
          placeholder="e.g., Kitchen, Bathroom, etc."
          value={formData.service}
          onChange={handleChange}
        />
        <label htmlFor="description">Description of Inquiry*</label>
        <textarea
          id="description"
          name="description"
          placeholder="Describe your inquiry in detail"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit Your Inquiry</button>
      </form>
      <div className="image-section">
        <img src={contactImage} alt="Contact Us" />
      </div>
    </section>
  );
};

export default ContactCard;
