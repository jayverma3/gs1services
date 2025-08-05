import React from "react";
import { Link } from "react-router-dom";
import "./ScrollingWords.css";

const words = [
  { text: "Roofing", path: "/service-roof" },
  { text: "•" },
  { text: "Siding", path: "/service-siding" },
  { text: "•" },
  { text: "Decks", path: "/service-decks" },
  { text: "•" },
  { text: "Windows", path: "/service-windows" },
  { text: "•" },
  { text: "Gutters", path: "/service-gutters" },
  { text: "•" },
  { text: "Kitchen", path: "/service-kitchen" },
  { text: "•" },
  { text: "Bathroom", path: "/service-bathroom" },
  { text: "•" },
  { text: "Concrete Services", path: "/service-concrete" },
  { text: "•" },
  { text: "Basement Finish", path: "/service-basement" },
  { text: "•" },
];

const ScrollingWords = () => {
  return (
    <div className="scrolling-words-container">
      <div className="scrolling-words">
        {words.map((word, index) => (
          <span key={index} className="scrolling-word">
            {word.path ? <Link to={word.path}>{word.text}</Link> : word.text}
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {words.map((word, index) => (
          <span key={index + words.length} className="scrolling-word">
            {word.path ? <Link to={word.path}>{word.text}</Link> : word.text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ScrollingWords;
