import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import detailsData from "../../serviceDetails.json";

import basement1 from "../../assets/images/services/basement/basement-framing-and-electrical.jpg";
import basement2 from "../../assets/images/services/basement/tips-for-finishing-basements.jpg";
import basement3 from "../../assets/images/services/basement/Screen-Shot-2020-09-23-at-11.15.19-AM.png";
import basement4 from "../../assets/images/services/basement/Finished+Basement+Framing.jpg";

const ServiceBasement = () => {
  const basementImages = [basement1, basement2, basement3, basement4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Basement Services"
          description="Smartly designed basement spaces tailored for comfort, productivity, or entertainment."
          images={basementImages}
          blogs={blogData.basement}
          whyData={whyData.basement}
          detailsData={detailsData.basement}
          service="basement"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceBasement;
