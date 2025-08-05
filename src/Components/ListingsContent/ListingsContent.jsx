import React from "react";
import "./ListingsContent.css";

const listings = [
  {
    id: 1,
    title: "Listing One",
    description: "Description for listing one.",
    url: "https://example.com/listing-one",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    title: "Listing Two",
    description: "Description for listing two.",
    url: "https://example.com/listing-two",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    title: "Listing Three",
    description: "Description for listing three.",
    url: "https://example.com/listing-three",
    image:
      "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=400&q=80",
  },
];

const ListingsContent = () => {
  const handleCardClick = (url) => {
    window.open(url, "_blank");
  };

  return (
    <section className="listings-content-container">
      <h2 className="main-heading">Listings</h2>
      <div className="cards-container">
        {listings.map(({ id, title, description, image, url }) => (
          <div
            key={id}
            className="card"
            onClick={() => handleCardClick(url)}
            tabIndex={0}
            role="button"
            onKeyPress={(e) => {
              if (e.key === "Enter") handleCardClick(url);
            }}
          >
            <img src={image} alt={title} className="card-image" />
            <div className="card-text">
              <h3 className="card-title">{title}</h3>
              <p className="card-description">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ListingsContent;
