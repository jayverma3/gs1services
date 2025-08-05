import React, { useState, useEffect, useCallback } from "react";
import "./ImageSlider.css";

import image1 from "../../assets/images/services/deck/gallery_3.jpg";
import image2 from "../../assets/images/services/basement/Education-House-ICF-Basement-Going-Up-2000x1333.jpg";
import image3 from "../../assets/images/services/bathroom/renovating-a-bathroom-nz-2-1024x691.jpg";
import image4 from "../../assets/images/services/concrete/Concrete-Foundation-work-0864-640w.webp";
import image5 from "../../assets/images/services/kitchen/kitchen-renovation-services.webp";
import image6 from "../../assets/images/services/deck/timber-deck-pod.jpg";
import image7 from "../../assets/images/services/basement/tips-for-finishing-basements.jpg";
import image8 from "../../assets/images/services/bathroom/budget-bathroom-remodeling.jpg";
import image9 from "../../assets/images/services/concrete/pexels-jvalenciazz-12845907.jpg";

const images = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 5000); // Change slide every 5 seconds

    return () => {
      clearInterval(timer);
    };
  }, [goToNext]);

  return (
    <div className="image-slider-wrapper">
      <h2 className="slider-title">Our Work</h2>
      <div className="image-slider">
        <div className="slider-arrow left-arrow" onClick={goToPrevious}>
          &#10094;
        </div>
        <div className="slider-arrow right-arrow" onClick={goToNext}>
          &#10095;
        </div>
        {images.map((image, index) => (
          <div
            key={index}
            className={`slider-image ${index === currentIndex ? "active" : ""}`}
            style={{
              backgroundImage: `url(${image})`,
              animationDelay: `${index === currentIndex ? "0s" : "10s"}`,
            }}
          ></div>
        ))}
        <div className="slider-dots">
          {images.map((_, index) => (
            <div
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
