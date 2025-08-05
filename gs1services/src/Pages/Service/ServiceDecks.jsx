import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";
import blogData from "../../blogs.json";
import whyData from "../../why.json";
import detailsData from "../../serviceDetails.json";

import deck1 from "../../assets/images/services/deck/hq720.jpg";
import deck2 from "../../assets/images/services/deck/gallery_3.jpg";
import deck3 from "../../assets/images/services/deck/more-work-than-i-thought-but-turned-out-better-than-i-could-v0-bpos9pderiva1.webp";
import deck4 from "../../assets/images/services/deck/timber-deck-pod.jpg";

const ServiceDecks = () => {
  const deckImages = [deck1, deck2, deck3, deck4];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Deck Services"
          description="Custom-designed decks that blend durability and elegance, perfect for outdoor living."
          images={deckImages}
          blogs={blogData.decks}
          whyData={whyData.decks}
          detailsData={detailsData.decks}
          service="decks"
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceDecks;
