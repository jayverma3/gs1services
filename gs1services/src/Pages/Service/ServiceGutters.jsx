import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import detailsData from "../../serviceDetails.json";

// Import all the necessary images for the gutter service
import gutter1 from "../../assets/images/services/gutters/AdobeStock_917377453.jpeg";
import gutter2 from "../../assets/images/services/gutters/Clogged-Gutter-2.jpeg";
import gutter3 from "../../assets/images/services/gutters/Downspout-Drain-cleaning-1.jpg";
import gutter4 from "../../assets/images/services/gutters/fast-fix-gutters-retina_retina_8aa0115581e9031690c8a2109a163022.webp";

const ServiceGutters = () => {
  // Define the array of images to be passed to the layout
  const gutterImages = [gutter1, gutter2, gutter3, gutter4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Gutter Services"
          description="Effective gutter systems designed to prevent water damage and maintain your property’s integrity."
          images={gutterImages} // Pass the array of images
          blogs={blogData.gutters}
          whyData={whyData.gutters}
          detailsData={detailsData.gutters}
          service="gutters"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceGutters;
