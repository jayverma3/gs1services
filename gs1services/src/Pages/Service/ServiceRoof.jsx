import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import detailsData from "../../serviceDetails.json";

import roof1 from "../../assets/images/services/roof/roofing.jpg";
import roof2 from "../../assets/images/services/roof/ARoofingCompany.webp";
import roof3 from "../../assets/images/services/roof/Capital-Safety-Residential-41.jpg";
import roof4 from "../../assets/images/services/roof/Roofing-Contractors-Sherwood-OR.jpg";

const ServiceRoof = () => {
  const roofImages = [roof1, roof2, roof3, roof4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Roofing Services"
          description="We provide comprehensive roofing services, from installation to repairs, ensuring your home is protected from the elements with a high-quality, durable roof."
          images={roofImages}
          blogs={blogData.roofing}
          whyData={whyData.roofing}
          detailsData={detailsData.roofing} // Ensure detailsData is passed correctly
          service="roofing"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceRoof;
