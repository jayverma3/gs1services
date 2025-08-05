import React from "react";
import { motion } from "framer-motion";
import { Users, Gem, ShieldCheck } from "lucide-react";
import "./OurCommitment.css";
import commitmentImage from "../../assets/images/commitment.png"; // Assuming you have an image here

const commitments = [
  {
    icon: <Users size={32} className="oc-icon" />,
    title: "Community-Centric Approach",
    description:
      "We build lasting relationships by understanding and serving the unique needs of every community we work in.",
  },
  {
    icon: <Gem size={32} className="oc-icon" />,
    title: "Premium Materials",
    description:
      "We source only the finest, most durable materials to ensure our work stands the test of time.",
  },
  {
    icon: <ShieldCheck size={32} className="oc-icon" />,
    title: "Proactive Solutions",
    description:
      "Our team anticipates challenges and delivers innovative solutions to ensure your project is a seamless success.",
  },
];

const OurCommitment = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="oc-section">
      <div className="oc-container">
        <motion.div
          className="oc-image-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={imageVariants}
        >
          <img
            src={commitmentImage}
            alt="Our Commitment to Excellence"
            className="oc-image"
          />
        </motion.div>
        <motion.div
          className="oc-content-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2 className="oc-main-title" variants={itemVariants}>
            Our Commitment to Excellence
          </motion.h2>
          <motion.p className="oc-description" variants={itemVariants}>
            We are dedicated to providing the highest quality of service,
            ensuring every project is completed to your satisfaction. Our team
            of experts uses only the best materials and techniques to deliver
            exceptional results that last.
          </motion.p>
          <div className="oc-commitments-list">
            {commitments.map((item, index) => (
              <motion.div
                className="oc-commitment-item"
                key={index}
                variants={itemVariants}
              >
                <div className="oc-icon-wrapper">{item.icon}</div>
                <div className="oc-item-text">
                  <h3 className="oc-item-title">{item.title}</h3>
                  <p className="oc-item-description">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurCommitment;
