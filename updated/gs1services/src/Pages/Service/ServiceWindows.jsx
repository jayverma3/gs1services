import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import windowImage from "../../assets/images/wall.jpg";

import window1 from "../../assets/images/services/windows/1.jpg";
import window2 from "../../assets/images/services/windows/aluminium-window-work-services-20240524180902294.jpg";
import window3 from "../../assets/images/services/windows/Installing-new-timber-sash-windows.webp";
import window4 from "../../assets/images/services/windows/white-upvc-windows-work-1716440087-7442406.jpeg";

const ServiceWindows = () => {
  const windowImages = [window1, window2, window3, window4];
  const windowBlogs = [
    {
      name: "Window Installation",
      description:
        "Energy-efficient window installations to improve comfort and reduce utility bills.",
      price: "$300 - $1,000 per window",
    },
    {
      name: "Window Repair",
      description: "Repair of broken seals, cracks, and other window issues.",
      price: "$100 - $500",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Window Services"
          description="Professional window repairs and installations to restore comfort and energy efficiency."
          images={windowImages}
          blogs={windowBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceWindows;
