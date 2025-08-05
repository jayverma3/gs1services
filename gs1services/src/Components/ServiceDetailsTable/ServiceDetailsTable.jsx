import React, { useState } from "react";
import "./ServiceDetailsTable.css";

const ServiceDetailsTable = ({ detailsData }) => {
  if (!detailsData) {
    return null;
  }

  const tabKeys = Object.keys(detailsData);
  const [selectedTab, setSelectedTab] = useState(tabKeys[0]);

  const selectedContent = detailsData[selectedTab];

  const renderContent = () => {
    if (selectedTab === "images" && selectedContent.gallery) {
      return (
        <div className="sdt-image-gallery">
          {selectedContent.gallery.map((item, index) => (
            <div key={index} className="sdt-gallery-item">
              <img
                src={item.image}
                alt={item.title}
                className="sdt-gallery-image"
              />
              <div className="sdt-gallery-text">
                <h4 className="sdt-gallery-title">{item.title}</h4>
                <p className="sdt-gallery-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <>
        <h3 className="sdt-title">{selectedContent.title}</h3>
        <img
          src={selectedContent.image}
          alt={selectedContent.title}
          className="sdt-image"
        />
        <ul className="sdt-description">
          {selectedContent.description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </>
    );
  };

  return (
    <div className="sdt-container">
      <div className="sdt-left-panel">
        <ul>
          {tabKeys.map((tab) => (
            <li
              key={tab}
              className={`sdt-tab ${selectedTab === tab ? "active" : ""}`}
              onClick={() => setSelectedTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </li>
          ))}
        </ul>
      </div>
      <div className="sdt-right-panel">{renderContent()}</div>
    </div>
  );
};

export default ServiceDetailsTable;
