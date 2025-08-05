import React from "react";
import "./BlogComponent.css";

const BlogComponent = ({ blogs }) => {
  return (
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
  );
};

export default BlogComponent;