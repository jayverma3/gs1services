import React, { useState } from "react";
import "./ContactUsCard.css";
import contactImage from "../../assets/images/backcontact.jpg";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Phone,
  Mail,
  User,
  Building,
  Calendar,
  DollarSign,
  MessageSquare,
  ChevronDown,
} from "lucide-react";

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
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) =>
        form.append(key, value)
      );

      const response = await fetch(
        "https://g-1sg.com/api/contact_form_handler.php",
        {
          method: "POST",
          body: form,
        }
      );

      if (response.ok) {
        setSubmitted(true);
        confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
      } else {
        const result = await response.json();
        console.error("Submission error:", result.error);
        setErrors({ form: "An unexpected error occurred. Please try again." });
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setErrors({
        form: "Failed to submit the form. Please check your connection.",
      });
    }
  };

  return (
    <section className="cuc-section">
      <div className="cuc-container">
        <div className="cuc-info-panel">
          <div className="cuc-info-content">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Get in Touch
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Ready to start your next project? Fill out the form and our team
              will get back to you promptly.
            </motion.p>
            <motion.div
              className="cuc-contact-details"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <a href="tel:+17343282118" className="cuc-contact-item">
                <Phone size={20} />
                <span>+1 (734) 328-2118</span>
              </a>
              <a
                href="mailto:gs1propertysolutions@gmail.com"
                className="cuc-contact-item"
              >
                <Mail size={20} />
                <span>gs1propertysolutions@gmail.com</span>
              </a>
            </motion.div>
          </div>
          <div
            className="cuc-background-image"
            style={{ backgroundImage: `url(${contactImage})` }}
          />
        </div>

        <div className="cuc-form-panel">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thankyou"
                className="cuc-thankyou-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <h3>Thank You!</h3>
                <p>Your request has been sent. We'll be in touch soon!</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="cuc-form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="cuc-form-grid">
                  <InputField
                    id="fullName"
                    label="Full Name*"
                    error={errors.fullName}
                    value={formData.fullName}
                    onChange={handleChange}
                    icon={<User />}
                  />
                  <InputField
                    id="phoneNumber"
                    label="Phone Number*"
                    type="tel"
                    error={errors.phoneNumber}
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    icon={<Phone />}
                  />
                  <InputField
                    id="email"
                    label="Email Address*"
                    type="email"
                    error={errors.email}
                    value={formData.email}
                    onChange={handleChange}
                    icon={<Mail />}
                  />

                  <div
                    className={`cuc-form-group ${
                      errors.service ? "has-error" : ""
                    }`}
                  >
                    <label htmlFor="service">Service of Interest*</label>
                    <div className="cuc-select-wrapper">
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
                        ].map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="cuc-select-arrow" />
                    </div>
                    {errors.service && (
                      <p className="cuc-error-msg">{errors.service}</p>
                    )}
                  </div>

                  <InputField
                    id="propertyAddress"
                    label="Property Address / Zip Code"
                    value={formData.propertyAddress}
                    onChange={handleChange}
                    icon={<Building />}
                  />

                  <div className="cuc-form-group">
                    <label>Property Type</label>
                    <div className="cuc-radio-group">
                      {["Residential", "Commercial"].map((type) => (
                        <label key={type} className="cuc-radio-label">
                          <input
                            type="radio"
                            name="propertyType"
                            value={type}
                            checked={formData.propertyType === type}
                            onChange={handleChange}
                          />
                          <span className="cuc-radio-custom"></span>
                          {type}
                        </label>
                      ))}
                    </div>
                  </div>

                  <InputField
                    id="startDate"
                    label="Preferred Start Date"
                    type="date"
                    value={formData.startDate}
                    onChange={handleChange}
                    icon={<Calendar />}
                  />
                  <InputField
                    id="budget"
                    label="Budget Range"
                    placeholder="e.g., $5,000 - $10,000"
                    value={formData.budget}
                    onChange={handleChange}
                    icon={<DollarSign />}
                  />

                  <div
                    className={`cuc-form-group cuc-full-width ${
                      errors.projectDescription ? "has-error" : ""
                    }`}
                  >
                    <label htmlFor="projectDescription">
                      Project Description*
                    </label>
                    <div className="cuc-textarea-wrapper">
                      <MessageSquare className="cuc-textarea-icon" />
                      <textarea
                        id="projectDescription"
                        name="projectDescription"
                        placeholder="Tell us about your project..."
                        value={formData.projectDescription}
                        onChange={handleChange}
                        rows="4"
                        required
                      />
                    </div>
                    {errors.projectDescription && (
                      <p className="cuc-error-msg">
                        {errors.projectDescription}
                      </p>
                    )}
                  </div>
                </div>

                {errors.form && (
                  <p className="cuc-error-msg cuc-form-error">{errors.form}</p>
                )}

                <motion.button
                  className="cuc-submit-btn"
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                >
                  Request a Free Estimate
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const InputField = ({
  id,
  label,
  type = "text",
  placeholder,
  error,
  value,
  onChange,
  icon,
}) => (
  <motion.div
    className={`cuc-form-group ${error ? "has-error" : ""}`}
    variants={shakeVariants}
    animate={error ? "shake" : "still"}
  >
    <label htmlFor={id}>{label}</label>
    <div className="cuc-input-wrapper">
      {icon}
      <input
        type={type}
        id={id}
        name={id}
        placeholder={placeholder || label.replace("*", "")}
        value={value}
        onChange={onChange}
        required={label.includes("*")}
      />
    </div>
    {error && <p className="cuc-error-msg">{error}</p>}
  </motion.div>
);

export default ContactUsCard;
