import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import sidingImage from "../../assets/images/siding.png";

import detailsData from "../../serviceDetails.json";

import siding1 from "../../assets/images/services/siding/2.webp";
import siding2 from "../../assets/images/services/siding/shutterstock_1579247497-min-scaled.jpg";
import siding3 from "../../assets/images/services/siding/Siding-by-Preserve-Services.jpg";
import siding4 from "../../assets/images/services/siding/siding-install.jpeg";

const ServiceSiding = () => {
  const sidingImages = [siding1, siding2, siding3, siding4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Siding Services"
          description="We offer expert siding installation and repair services to boost curb appeal and improve energy efficiency."
          images={sidingImages}
          blogs={blogData.siding}
          whyData={whyData.siding}
          detailsData={detailsData.siding}
          service="siding"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceSiding;
