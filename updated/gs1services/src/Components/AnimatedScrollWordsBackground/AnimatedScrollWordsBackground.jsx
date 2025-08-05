import React, { useState, useEffect } from "react";
import "./AnimatedScrollWordsBackground.css";
import homeImg from "../../assets/images/home_img.jpg";

const words = [
  "Your Dream Home Awaits You",
  "Unlock Your Dream Home with Us",
  "Affordable Housing Services in Your Area",
  "Update Your Home with Our Finest Services",
  "Transforming your House into Home",
  "Invest in Your Future",
  "Home Sweet Home",
];

const AnimatedScrollWordsBackground = () => {
  const [showWords, setShowWords] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowWords(true);
      } else {
        setShowWords(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`background-container ${showWords ? "backdrop-active" : ""}`}
      style={{ backgroundImage: `url(${homeImg})` }}
    >
      {showWords && (
        <div className="words-container">
          {words.map((word, index) => (
            <span
              key={index}
              className="animated-word"
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              {word}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnimatedScrollWordsBackground;
