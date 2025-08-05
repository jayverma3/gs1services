import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";

// Import all the necessary images for the gutter service
import gutter1 from "../../assets/images/services/gutters/AdobeStock_917377453.jpeg";
import gutter2 from "../../assets/images/services/gutters/Clogged-Gutter-2.jpeg";
import gutter3 from "../../assets/images/services/gutters/Downspout-Drain-cleaning-1.jpg";
import gutter4 from "../../assets/images/services/gutters/fast-fix-gutters-retina_retina_8aa0115581e9031690c8a2109a163022.webp";

const ServiceGutters = () => {
  // Define the array of images to be passed to the layout
  const gutterImages = [gutter1, gutter2, gutter3, gutter4];

  const gutterBlogs = [
    {
      name: "Gutter Installation",
      description:
        "Seamless gutter installation to protect your home from water damage.",
      price: "$5 - $15 per foot",
    },
    {
      name: "Gutter Cleaning & Repair",
      description:
        "Thorough cleaning and repair of your existing gutter system.",
      price: "$100 - $400",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Gutter Services"
          description="Effective gutter systems designed to prevent water damage and maintain your property’s integrity."
          images={gutterImages} // Pass the array of images
          blogs={gutterBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceGutters;