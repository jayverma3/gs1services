import React from "react";
import { motion } from "framer-motion";
import "./ServiceLayout.css";
import PortraitImage from "../PortraitImage/PortraitImage";
import BlogComponent from "../BlogComponent/BlogComponent";
import WhyComponent from "../WhyComponent/WhyComponent";
import ServiceDetailsTable from "../ServiceDetailsTable/ServiceDetailsTable";
import ServiceSubcatagoryTable from "../ServiceSubcatagoryTable/ServiceSubcatagoryTable";

const ServiceLayout = ({
  title,
  description,
  images,
  blogs,
  whyData,
  detailsData,
  service,
}) => {
  const primaryImage = images && images.length > 0 ? images[0] : null;

  return (
    <motion.div
      className="sl-page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Immersive Header */}
      <motion.header
        className="sl-header"
        style={{
          backgroundImage: primaryImage ? `url(${primaryImage})` : "none",
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="sl-header-overlay"></div>
        <div className="sl-header-content">
          <motion.h1
            className="sl-title"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {title}
          </motion.h1>
          <motion.p
            className="sl-description"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {description}
          </motion.p>
        </div>
      </motion.header>

      {/* Main Content Area */}
      <main className="sl-main-content">
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <ServiceDetailsTable detailsData={detailsData} />
        </motion.section>

        {service && (
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <ServiceSubcatagoryTable service={service} />
          </motion.section>
        )}

        {/* Conditionally render WhyComponent */}
        {whyData && (
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <WhyComponent
              title={whyData.title}
              description={whyData.description}
            />
          </motion.section>
        )}

        {/* Image Gallery */}
        {images && images.length > 1 && (
          <motion.section
            className="sl-gallery-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="sl-section-title">Project Gallery</h2>
            <PortraitImage images={images.slice(1)} />
          </motion.section>
        )}

        {/* Blog/Related Articles Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="sl-section-title">Learn More</h2>
          <BlogComponent blogs={blogs} />
        </motion.section>
      </main>
    </motion.div>
  );
};

export default ServiceLayout;
