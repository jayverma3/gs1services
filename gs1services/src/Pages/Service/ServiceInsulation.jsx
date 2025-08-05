import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import detailsData from "../../serviceDetails.json";

// Placeholder images from the roof service
import insulation1 from "../../assets/images/services/roof/roofing.jpg";
import insulation2 from "../../assets/images/services/roof/ARoofingCompany.webp";
import insulation3 from "../../assets/images/services/roof/Capital-Safety-Residential-41.jpg";
import insulation4 from "../../assets/images/services/roof/Roofing-Contractors-Sherwood-OR.jpg";

const ServiceInsulation = () => {
  const insulationImages = [insulation1, insulation2, insulation3, insulation4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Insulation Services"
          description="Expert insulation services for improved energy efficiency and home comfort."
          images={insulationImages}
          blogs={blogData.insulation}
          whyData={whyData.insulation}
          detailsData={detailsData.insulation}
          service="insulation"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceInsulation;
