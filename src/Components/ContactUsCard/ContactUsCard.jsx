import React, { useState } from "react";
import "./ContactUsCard.css";
import contactImage from "../../assets/images/backcontact.jpg";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const shakeVariants = {
  shake: {
    x: [0, -5, 5, -5, 5, 0],
    transition: { duration: 0.4 },
  },
  still: { x: 0 },
};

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
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Name is required.";
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (!/^\+?[0-9\s\-]{7,15}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Invalid phone number.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }
    if (!formData.service.trim())
      newErrors.service = "Please select a service.";
    if (!formData.projectDescription.trim())
      newErrors.projectDescription = "Project description is required.";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setError(true);
      return;
    }

    setError(false);
    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) =>
        form.append(key, value)
      );

      const response = await fetch(
        "https://g-1sg.com/api/contact_form_handler.php", // Replace if needed
        {
          method: "POST",
          body: form,
        }
      );

      const result = await response.json();

      if (response.ok) {
        setSubmitted(true);
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } else {
        console.error("Submission error:", result.error);
        setError(true);
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setError(true);
    }
  };

  return (
    <section className="cuc-contact-us-card-container">
      <div
        className="cuc-background-image"
        style={{ backgroundImage: `url(${contactImage})` }}
      ></div>

      <div className="cuc-content-wrapper">
        <div className="cuc-text-section">
          <h2>Contact Us</h2>
          <p>
            Ready to start your next project? Get in touch with us for reliable
            and professional property services. Fill out the form and we'll get
            back to you as soon as possible.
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
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="thankyou"
              className="thankyou-message"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2>Thank you for contacting us! 🎉</h2>
              <p>We’ll reach out to you shortly.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="cuc-form-section"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {[
                {
                  id: "fullName",
                  label: "Full Name*",
                  type: "text",
                  placeholder: "Enter your full name",
                },
                {
                  id: "phoneNumber",
                  label: "Phone Number*",
                  type: "tel",
                  placeholder: "Enter your phone number",
                },
                {
                  id: "email",
                  label: "Email Address*",
                  type: "email",
                  placeholder: "Enter your email address",
                },
              ].map(({ id, label, type, placeholder }) => (
                <motion.div
                  key={id}
                  className="cuc-form-group"
                  variants={shakeVariants}
                  animate={errors[id] ? "shake" : "still"}
                >
                  <label htmlFor={id}>{label}</label>
                  <input
                    type={type}
                    id={id}
                    name={id}
                    placeholder={placeholder}
                    value={formData[id]}
                    onChange={handleChange}
                    required
                  />
                  {errors[id] && <p className="error-msg">{errors[id]}</p>}
                </motion.div>
              ))}

              <motion.div
                className="cuc-form-group cuc-full-width"
                variants={shakeVariants}
                animate={errors.service ? "shake" : "still"}
              >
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
                  {[
                    "ROOFING",
                    "SIDING",
                    "DECKS",
                    "WINDOWS",
                    "GUTTERS",
                    "KITCHEN REMODEL",
                    "BASEMENT REMODEL",
                    "BATHROOM REMODEL",
                    "CONCRETE WORK",
                  ].map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="error-msg">{errors.service}</p>
                )}
              </motion.div>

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
                  {["Residential", "Commercial"].map((type) => (
                    <label key={type}>
                      <input
                        type="radio"
                        name="propertyType"
                        value={type}
                        checked={formData.propertyType === type}
                        onChange={handleChange}
                      />
                      {type}
                    </label>
                  ))}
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

              <motion.div
                className="cuc-form-group cuc-full-width"
                variants={shakeVariants}
                animate={errors.projectDescription ? "shake" : "still"}
              >
                <label htmlFor="projectDescription">
                  Tell us about your project*
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  placeholder="e.g., I need a new deck for the backyard..."
                  value={formData.projectDescription}
                  onChange={handleChange}
                  rows="4"
                  required
                />
                {errors.projectDescription && (
                  <p className="error-msg">{errors.projectDescription}</p>
                )}
              </motion.div>

              <motion.button whileTap={{ scale: 0.95 }} type="submit">
                Request a Estimate
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ContactUsCard;
