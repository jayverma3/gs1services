import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";

import roof1 from "../../assets/images/services/roof/roofing.jpg";
import roof2 from "../../assets/images/services/roof/ARoofingCompany.webp";
import roof3 from "../../assets/images/services/roof/Capital-Safety-Residential-41.jpg";
import roof4 from "../../assets/images/services/roof/Roofing-Contractors-Sherwood-OR.jpg";

const ServiceRoof = () => {
  const roofImages = [roof1, roof2, roof3, roof4];
  const roofBlogs = [
    {
      name: "New Roof Installation",
      description:
        "Complete installation of a new roof system, ensuring durability and protection.",
      price: "$5,000 - $20,000",
    },
    {
      name: "Roof Repair",
      description:
        "Expert repair of leaks, missing shingles, and other common roofing issues.",
      price: "$200 - $1,500",
    },
    {
      name: "Roof Inspection",
      description:
        "Thorough inspection to assess the condition of your roof and identify potential problems.",
      price: "$100 - $300",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Roofing Services"
          description="We provide comprehensive roofing services, from installation to repairs, ensuring your home is protected from the elements with a high-quality, durable roof."
          images={roofImages}
          blogs={roofBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceRoof;
