import React from "react";
import "./ServiceLayout.css";
import PortraitImage from "../PortraitImage/PortraitImage";

const ServiceLayout = ({ title, description, images, blogs }) => {
  return (
    <div className="sl-container">
      <div className="sl-header">
        <div className="sl-header-content">
          <h1 className="sl-title">{title}</h1>
          <p className="sl-description">{description}</p>
        </div>
        {/* The PortraitImage component now receives the images from props */}
        <PortraitImage images={images} />
      </div>
      <div className="sl-blogs-container">
        <h2 className="sl-blogs-title">Related Posts</h2>
        <div className="sl-blogs-grid">
          {blogs.map((blog, index) => (
            <div className="sl-blog-card" key={index}>
              <h3 className="sl-blog-name">{blog.name}</h3>
              <p className="sl-blog-description">{blog.description}</p>
              <p className="sl-blog-price">{blog.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceLayout;