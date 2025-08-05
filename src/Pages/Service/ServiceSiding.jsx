import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import sidingImage from "../../assets/images/siding.png";

import siding1 from "../../assets/images/services/siding/2.webp";
import siding2 from "../../assets/images/services/siding/shutterstock_1579247497-min-scaled.jpg";
import siding3 from "../../assets/images/services/siding/Siding-by-Preserve-Services.jpg";
import siding4 from "../../assets/images/services/siding/siding-install.jpeg";

const ServiceSiding = () => {
  const sidingImages = [siding1, siding2, siding3, siding4];

  const sidingBlogs = [
    {
      name: "Siding Installation",
      description:
        "Expert installation of new siding to enhance your home's curb appeal and energy efficiency.",
      price: "$4,000 - $15,000",
    },
    {
      name: "Siding Repair",
      description: "Professional repair of damaged or warped siding panels.",
      price: "$200 - $1,000",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Siding Services"
          description="We offer expert siding installation and repair services to boost curb appeal and improve energy efficiency."
          images={sidingImages}
          blogs={sidingBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceSiding;
