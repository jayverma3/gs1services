import React from "react";
import "./ScrollingWords.css";

const words = [
  "Roofing",
  "•",
  "Siding",
  "•",
  "Decks",
  "•",
  "Windows",
  "•",
  "Drainage system",
  "•",
  "Kitchen",
  "•",
  "Bath",
  "•",
  "Concrete Services",
  "•",
  "Basement Finish",
  "•",
];

const ScrollingWords = () => {
  return (
    <div className="scrolling-words-container">
      <div className="scrolling-words">
        {words.map((word, index) => (
          <span key={index} className="scrolling-word">
            {word}
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {words.map((word, index) => (
          <span key={index + words.length} className="scrolling-word">
            {word}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ScrollingWords;
