import React from 'react';
import './AnimatedBackground.css';

/**
 * A reusable component that creates a subtle, animated gradient background
 * with floating geometric shapes.
 *
 * To use it, import the component and place it as the first child in your
 * container. Then, ensure your container has `position: relative` and
 * the rest of your content has a `position: relative` and `z-index: 2`
 * to appear on top of the background.
 *
 * @component
 * @example
 * // In your component's JSX
 * import AnimatedBackground from './components/AnimatedBackground/AnimatedBackground';
 *
 * <div className="your-container-class">
 *   <AnimatedBackground />
 *   <div className="your-content-class">
 *     ... your content here ...
 *   </div>
 * </div>
 *
 * // In your component's CSS
 * .your-container-class {
 *   position: relative;
 *   overflow: hidden; // Recommended
 * }
 *
 * .your-content-class {
 *   position: relative;
 *   z-index: 2;
 * }
 */
const AnimatedBackground = () => {
  return (
    <div className="animated-background-container">
      <div className="shapes-container">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;
