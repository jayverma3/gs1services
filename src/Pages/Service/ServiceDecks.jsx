import React from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import ServiceLayout from "../../Components/ServiceLayout/ServiceLayout";

import deck1 from "../../assets/images/services/deck/hq720.jpg";
import deck2 from "../../assets/images/services/deck/gallery_3.jpg";
import deck3 from "../../assets/images/services/deck/more-work-than-i-thought-but-turned-out-better-than-i-could-v0-bpos9pderiva1.webp";
import deck4 from "../../assets/images/services/deck/timber-deck-pod.jpg";

const ServiceDecks = () => {
  const deckImages = [deck1, deck2, deck3, deck4];
  const deckBlogs = [
    {
      name: "Custom Deck Design",
      description:
        "Collaborative design process to create the perfect deck for your outdoor living space.",
      price: "$500 - $2,000",
    },
    {
      name: "Deck Installation",
      description:
        "Professional installation of wood or composite decks, built to last.",
      price: "$3,000 - $15,000",
    },
    {
      name: "Deck Repair & Refinishing",
      description: "Restore the beauty and safety of your existing deck.",
      price: "$500 - $2,500",
    },
  ];

  return (
    <div>
      <Header />
      <div style={{ paddingTop: "80px" }}>
        <ServiceLayout
          title="Deck Services"
          description="Custom-designed decks that blend durability and elegance, perfect for outdoor living."
          images={deckImages}
          blogs={deckBlogs}
        />
      </div>
      <Footer />
    </div>
  );
};

export default ServiceDecks;
