import React from "react";
import "./AnimatedGeometricBackground.css";

const AnimatedGeometricBackground = () => {
  return (
    <div className="geometric-background">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="pattern-circles"
            x="0"
            y="0"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="20" cy="20" r="2" fill="#f5f1d0" opacity="0.1" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#pattern-circles)" />

        <g className="shape-group">
          <circle className="shape shape-1" cx="10%" cy="50%" r="50" />
          <circle className="shape shape-2" cx="80%" cy="20%" r="30" />
          <rect className="shape shape-3" x="30%" y="70%" width="100" height="100" />
          <polygon className="shape shape-4" points="90,10 40,198 190,78 10,78 160,198" />
        </g>
      </svg>
    </div>
  );
};

export default AnimatedGeometricBackground;
