import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import concreteImage from "../../assets/images/plumbing.jpg";
import concrete1 from "../../assets/images/services/concrete/Concrete-Foundation-work-0864-640w.webp";
import concrete2 from "../../assets/images/services/concrete/istockphoto-186821913-612x612.jpg";
import concrete3 from "../../assets/images/services/concrete/pexels-jvalenciazz-12845907.jpg";
import concrete4 from "../../assets/images/services/concrete/concrete-works-500x500.webp";

const ServiceConcrete = () => {
  const concreteImages = [concrete1, concrete2, concrete3, concrete4];
  const concreteBlogs = [
    {
      name: "Concrete Driveway",
      description:
        "Durable and long-lasting concrete driveways, professionally installed.",
      price: "$8 - $18 per square foot",
    },
    {
      name: "Concrete Patio",
      description:
        "Create a beautiful and functional outdoor living space with a custom concrete patio.",
      price: "$6 - $15 per square foot",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Concrete Services"
          description="High-quality concrete solutions for residential and commercial projects."
          images={concreteImages}
          blogs={concreteBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceConcrete;
