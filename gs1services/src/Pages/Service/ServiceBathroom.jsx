import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import detailsData from "../../serviceDetails.json";

import bathroom1 from "../../assets/images/services/bathroom/Artboard-91000-s&s-01.png";
import bathroom2 from "../../assets/images/services/bathroom/bathroom-renovation-in-bangalore-1.jpg";
import bathroom3 from "../../assets/images/services/bathroom/budget-bathroom-remodeling.jpg";
import bathroom4 from "../../assets/images/services/bathroom/renovating-a-bathroom-nz-2-1024x691.jpg";

const ServiceBathroom = () => {
  const bathroomImages = [bathroom1, bathroom2, bathroom3, bathroom4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Bathroom Services"
          description="Beautiful bathroom transformations with modern layouts and luxurious finishes."
          images={bathroomImages}
          blogs={blogData.bathroom}
          whyData={whyData.bathroom}
          detailsData={detailsData.bathroom}
          service="bathroom"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceBathroom;
