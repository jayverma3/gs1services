import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";

import bathroom1 from "../../assets/images/services/bathroom/Artboard-91000-s&s-01.png";
import bathroom2 from "../../assets/images/services/bathroom/bathroom-renovation-in-bangalore-1.jpg";
import bathroom3 from "../../assets/images/services/bathroom/budget-bathroom-remodeling.jpg";
import bathroom4 from "../../assets/images/services/bathroom/renovating-a-bathroom-nz-2-1024x691.jpg";

const ServiceBathroom = () => {
  const bathroomImages = [bathroom1, bathroom2, bathroom3, bathroom4];

  const bathroomBlogs = [
    {
      name: "Full Bathroom Remodel",
      description:
        "Complete gut and remodel of your bathroom with modern layouts and luxurious finishes.",
      price: "$10,000 - $30,000+",
    },
    {
      name: "Tub-to-Shower Conversion",
      description:
        "Replace your old bathtub with a beautiful and accessible walk-in shower.",
      price: "$5,000 - $15,000",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Bathroom Services"
          description="Beautiful bathroom transformations with modern layouts and luxurious finishes."
          images={bathroomImages}
          blogs={bathroomBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceBathroom;
