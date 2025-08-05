import React from "react";
import { motion } from "framer-motion";
import "./About_heading_one.css";

// SVG Icons as React Components for better control and performance
const PurposeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const TrustIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const QualityIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 2-2 7-7 2 7 2 2 7 2-7 7-2-7-2-2-7z" />
    <path d="M3 21v-2" />
    <path d="M3 14v-2" />
    <path d="M21 3v2" />
    <path d="M21 10v2" />
    <path d="M10 3H8" />
    <path d="M17 3h-2" />
    <path d="M21 17v-2" />
    <path d="M8 21H3" />
    <path d="M14 21h7" />
  </svg>
);

const services = [
  { id: 1, title: "Driven by Purpose", icon: <PurposeIcon /> },
  { id: 2, title: "Built on Trust", icon: <TrustIcon /> },
  { id: 3, title: "Quality You Can See", icon: <QualityIcon /> },
];

const About_heading_one = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const cardHoverEffect = {
    scale: 1.05,
    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.3)",
    transition: { type: "spring", stiffness: 300 },
  };

  return (
    <motion.section
      className="ah-container"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.h2 className="ah-main-heading" variants={itemVariants}>
        About G-1 Services
      </motion.h2>
      <motion.hr className="ah-divider" variants={itemVariants} />
      <motion.p className="ah-subheading" variants={itemVariants}>
        At <strong>G-1 Services Group Inc.</strong>, we believe every home
        deserves quality, durability, and craftsmanship you can trust. Proudly
        serving communities across the USA, we specialize in complete exterior
        and interior construction solutions tailored to your vision and budget.
      </motion.p>
      <motion.p className="ah-subheading" variants={itemVariants}>
        From protecting your home with expert <strong>Roofing</strong>,{" "}
        <strong>Siding</strong>, <strong>Windows</strong>, and{" "}
        <strong>Gutters</strong> — to transforming your living spaces with
        beautiful <strong>Kitchen</strong>, <strong>Bathroom</strong>, and
        <strong>Deck</strong> renovations — we do it all.
      </motion.p>
      <motion.p className="ah-subheading" variants={itemVariants}>
        Our skilled team also delivers precise{" "}
        <strong>Concrete Services</strong> — strong, durable, and fully
        customized solutions for driveways, patios, foundations, sidewalks, and
        more — built to last and impress.
      </motion.p>
      <motion.p className="ah-subheading" variants={itemVariants}>
        With years of experience, licensed professionals, and a deep commitment
        to customer satisfaction, we turn houses into dream homes — one project
        at a time. Whether it's a quick fix or a full remodel, we're here to
        build it right the first time.
      </motion.p>
      <motion.p className="ah-subheading ah-italic" variants={itemVariants}>
        Let’s build something great together.
      </motion.p>

      <motion.div className="ah-cards-container" variants={containerVariants}>
        {services.map(({ id, title, icon }) => (
          <motion.div
            key={id}
            className="ah-card"
            variants={itemVariants}
            whileHover={cardHoverEffect}
          >
            <div className="ah-card-icon">{icon}</div>
            <div className="ah-card-text">
              <h3 className="ah-card-title">{title}</h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default About_heading_one;
