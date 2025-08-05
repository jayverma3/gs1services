import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedScrollWordsBackground.css';

const wordsRow1 = ["ROOFING", "SIDING", "WINDOWS", "GUTTERS", "CONCRETE", "REMODELING", "QUALITY"];
const wordsRow2 = ["KITCHEN", "BATHROOM", "BASEMENT", "DECKS", "INSULATION", "CRAFTSMANSHIP", "TRUST"];
const wordsRow3 = ["DURABILITY", "EXPERIENCE", "SOLUTIONS", "DESIGN", "CONSTRUCTION", "RELIABLE", "PROFESSIONAL"];

const WordRow = ({ words, direction = 'left' }) => {
  // Duplicate the words to create a seamless loop
  const extendedWords = [...words, ...words, ...words];
  
  const marqueeVariants = {
    animate: {
      x: direction === 'left' ? [0, -1080] : [-1080, 0],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 40,
          ease: "linear",
        },
      },
    },
  };

  return (
    <div className="aswb-word-row-wrapper">
      <motion.div
        className="aswb-word-row"
        variants={marqueeVariants}
        animate="animate"
      >
        {extendedWords.map((word, index) => (
          <span key={index} className="aswb-word">{word}</span>
        ))}
      </motion.div>
    </div>
  );
};

const AnimatedScrollWordsBackground = () => {
  return (
    <section className="aswb-section">
      <div className="aswb-content">
        <h2 className="aswb-title">Comprehensive Building Solutions</h2>
        <p className="aswb-subtitle">From foundation to finish, we deliver excellence in every detail.</p>
      </div>
      <div className="aswb-scrolling-container">
        <WordRow words={wordsRow1} direction="left" />
        <WordRow words={wordsRow2} direction="right" />
        <WordRow words={wordsRow3} direction="left" />
      </div>
    </section>
  );
};

export default AnimatedScrollWordsBackground;