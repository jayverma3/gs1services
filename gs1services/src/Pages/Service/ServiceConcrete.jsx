import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import concreteImage from "../../assets/images/plumbing.jpg";
import concrete1 from "../../assets/images/services/concrete/Concrete-Foundation-work-0864-640w.webp";
import concrete2 from "../../assets/images/services/concrete/istockphoto-186821913-612x612.jpg";
import concrete3 from "../../assets/images/services/concrete/pexels-jvalenciazz-12845907.jpg";
import concrete4 from "../../assets/images/services/concrete/concrete-works-500x500.webp";
import detailsData from "../../serviceDetails.json";

const ServiceConcrete = () => {
  const concreteImages = [concrete1, concrete2, concrete3, concrete4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Concrete Services"
          description="High-quality concrete solutions for residential and commercial projects."
          images={concreteImages}
          blogs={blogData.concrete}
          whyData={whyData.concrete}
          detailsData={detailsData.concrete}
          service="concrete"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceConcrete;
