import React, { useState } from 'react';
import './PortraitImage.css';

const PortraitImage = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return <p>No images provided.</p>;
  }

  const goToPrevious = () => {
    const isFirstImage = currentIndex === 0;
    const newIndex = isFirstImage ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastImage = currentIndex === images.length - 1;
    const newIndex = isLastImage ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <div className="pi-carousel-container">
      {images.length > 1 && (
        <button onClick={goToPrevious} className="pi-arrow pi-left-arrow">
          &#10094;
        </button>
      )}
      <div className="pi-image-wrapper">
        <img
          src={images[currentIndex]}
          alt={`Portrait ${currentIndex + 1}`}
          className="pi-image"
        />
      </div>
      {images.length > 1 && (
        <button onClick={goToNext} className="pi-arrow pi-right-arrow">
          &#10095;
        </button>
      )}
    </div>
  );
};

export default PortraitImage;
