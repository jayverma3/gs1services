import React, { useState } from "react";
import "./ContactUsCard.css";
import contactImage from "../../assets/images/backcontact.jpg";
import Header from "../Header/Header";

const ContactUsCard = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    service: "",
    propertyAddress: "",
    propertyType: "Residential",
    startDate: "",
    budget: "",
    projectDescription: "",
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
    <section className="cuc-contact-us-card-container">
      {/* The image is now a background element */}
      <div
        className="cuc-background-image"
        style={{ backgroundImage: `url(${contactImage})` }}
      ></div>

      <div className="cuc-content-wrapper">
        <div className="cuc-contact-us-top-section">
          <div className="cuc-text-section">
            <h2>Contact Us</h2>
            <p>
              Ready to start your next project? Get in touch with us for
              reliable and professional property services. Fill out the form and
              we'll get back to you as soon as possible.
            </p>
            <div className="cuc-contact-details">
              <p>
                <strong>Phone:</strong> (240) 813-9584
              </p>
              <p>
                <strong>Email:</strong> gs1propertysolutions@gmail.com
              </p>
            </div>
          </div>

          <form className="cuc-form-section" onSubmit={handleSubmit}>
            {/* Form groups remain the same */}
            <div className="cuc-form-group">
              <label htmlFor="fullName">Full Name*</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cuc-form-group">
              <label htmlFor="phoneNumber">Phone Number*</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                placeholder="Enter your phone number"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cuc-form-group cuc-full-width">
              <label htmlFor="email">Email Address*</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cuc-form-group cuc-full-width">
              <label htmlFor="service">
                Which service are you interested in?*
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="ROOFING">ROOFING</option>
                <option value="SIDING">SIDING</option>
                <option value="DECKS">DECKS</option>
                <option value="WINDOWS">WINDOWS</option>
                <option value="GUTTERS">GUTTERS</option>
                <option value="KITCHEN REMODEL">KITCHEN REMODEL</option>
                <option value="BASEMENT REMODEL">BASEMENT REMODEL</option>
                <option value="BATHROOM REMODEL">BATHROOM REMODEL</option>
                <option value="CONCRETE WORK">CONCRETE WORK</option>
              </select>
            </div>

            <div className="cuc-form-group">
              <label htmlFor="propertyAddress">
                Property Address / Zip Code
              </label>
              <input
                type="text"
                id="propertyAddress"
                name="propertyAddress"
                placeholder="Enter property address"
                value={formData.propertyAddress}
                onChange={handleChange}
              />
            </div>

            <div className="cuc-form-group">
              <label>Type of Property</label>
              <div className="cuc-radio-group">
                <label>
                  <input
                    type="radio"
                    name="propertyType"
                    value="Residential"
                    checked={formData.propertyType === "Residential"}
                    onChange={handleChange}
                  />
                  Residential
                </label>
                <label>
                  <input
                    type="radio"
                    name="propertyType"
                    value="Commercial"
                    checked={formData.propertyType === "Commercial"}
                    onChange={handleChange}
                  />
                  Commercial
                </label>
              </div>
            </div>

            <div className="cuc-form-group">
              <label htmlFor="startDate">Preferred Start Date</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>

            <div className="cuc-form-group">
              <label htmlFor="budget">Budget Range</label>
              <input
                type="text"
                id="budget"
                name="budget"
                placeholder="e.g., $5,000 - $10,000"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>

            <div className="cuc-form-group cuc-full-width">
              <label htmlFor="projectDescription">
                Tell us about your project
              </label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                placeholder="e.g., 'I need a new deck for the backyard...'"
                value={formData.projectDescription}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <button type="submit">Request a Estimate</button>
          </form>
        </div>{" "}
      </div>
    </section>
  );
};

export default ContactUsCard;
