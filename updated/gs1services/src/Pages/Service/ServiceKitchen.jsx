import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import kitchenImage from "../../assets/images/vault.jpg";

import kitchen1 from "../../assets/images/services/kitchen/Design-indian-kitchen-under-construction-(2).jpg";
import kitchen2 from "../../assets/images/services/kitchen/do-you-need-a-permit-1024x683.png";
import kitchen3 from "../../assets/images/services/kitchen/Kitchen-Remodeling-Construction-Project-Mesa-1030x773.jpg";
import kitchen4 from "../../assets/images/services/kitchen/Two-Rea-Pro-Construction-employees-work-on-a-kitchen-remodel-1024x731.webp";

const ServiceKitchen = () => {
  const kitchenImages = [kitchen1, kitchen2, kitchen3, kitchen4];
  const kitchenBlogs = [
    {
      name: "Full Kitchen Remodel",
      description:
        "Complete transformation of your kitchen with new cabinets, countertops, and appliances.",
      price: "$15,000 - $50,000+",
    },
    {
      name: "Cabinet Refacing",
      description: "A cost-effective way to update the look of your kitchen.",
      price: "$5,000 - $15,000",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Kitchen Services"
          description="Stunning kitchen designs and remodels that combine style, functionality, and lasting quality."
          images={kitchenImages}
          blogs={kitchenBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceKitchen;
