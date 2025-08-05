import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";

import basement1 from "../../assets/images/services/basement/basement-framing-and-electrical.jpg";
import basement2 from "../../assets/images/services/basement/tips-for-finishing-basements.jpg";
import basement3 from "../../assets/images/services/basement/Screen-Shot-2020-09-23-at-11.15.19-AM.png";
import basement4 from "../../assets/images/services/basement/Finished+Basement+Framing.jpg";

const ServiceBasement = () => {
  const basementImages = [basement1, basement2, basement3, basement4];

  const basementBlogs = [
    {
      name: "Basement Finishing",
      description:
        "Transform your unfinished basement into a beautiful and functional living space.",
      price: "$20,000 - $70,000+",
    },
    {
      name: "Basement Remodeling",
      description:
        "Update your existing basement to better suit your needs and style.",
      price: "$15,000 - $50,000+",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Basement Services"
          description="Smartly designed basement spaces tailored for comfort, productivity, or entertainment."
          images={basementImages}
          blogs={basementBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceBasement;
