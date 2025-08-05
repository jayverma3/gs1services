import React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle,
  Home,
  ChefHat,
  Warehouse,
  Wind,
  Construction,
  Droplets,
  Armchair,
  Layers,
  Bath,
  ShieldAlert,
} from "lucide-react";
import "./ProblemsAndSolutions.css";

const data = [
  {
    problem: "Leaky Roof & Water Damage",
    solution:
      "Our expert roofing services identify and repair leaks, preventing further water damage and protecting your home's structural integrity.",
    icon: <Home size={40} className="problem-icon" />,
  },
  {
    problem: "Outdated or Inefficient Kitchen",
    solution:
      "We design and remodel kitchens to be beautiful and functional, with modern appliances, custom cabinetry, and smart storage solutions.",
    icon: <ChefHat size={40} className="problem-icon" />,
  },
  {
    problem: "Cramped or Unusable Basement",
    solution:
      "Transform your basement into a valuable living space, whether it's a home theater, gym, or extra bedroom, finished to the highest standards.",
    icon: <Warehouse size={40} className="problem-icon" />,
  },
  {
    problem: "Drafty Windows & High Energy Bills",
    solution:
      "We install high-performance windows that improve insulation, reduce energy costs, and enhance your home's comfort and curb appeal.",
    icon: <Wind size={40} className="problem-icon" />,
  },
  {
    problem: "Worn-Out or Damaged Siding",
    solution:
      "Our siding solutions not only boost your home's appearance but also provide a durable, weather-resistant barrier for long-lasting protection.",
    icon: <Construction size={40} className="problem-icon" />,
  },
  {
    problem: "Clogged or Overflowing Gutters",
    solution:
      "We provide comprehensive gutter cleaning and repair to ensure proper water drainage, preventing foundation issues and landscape erosion.",
    icon: <Droplets size={40} className="problem-icon" />,
  },
  {
    problem: "Deteriorating Deck or Patio",
    solution:
      "From repairs to complete rebuilds, we create stunning, safe, and durable outdoor living spaces for you to enjoy for years to come.",
    icon: <Armchair size={40} className="problem-icon" />,
  },
  {
    problem: "Cracked or Uneven Concrete",
    solution:
      "Our concrete services address everything from driveways to foundations, ensuring a safe, stable, and visually appealing result.",
    icon: <Layers size={40} className="problem-icon" />,
  },
  {
    problem: "Old, Inefficient Bathroom",
    solution:
      "We create spa-like bathroom retreats with modern fixtures, beautiful tilework, and improved layouts that maximize space and comfort.",
    icon: <Bath size={40} className="problem-icon" />,
  },
  {
    problem: "Lack of Regular Home Maintenance",
    solution:
      "Our proactive maintenance plans help you stay ahead of repairs, preserving your home's value and preventing costly problems down the line.",
    icon: <ShieldAlert size={40} className="problem-icon" />,
  },
];

const ProblemsAndSolutions = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 80,
      },
    },
  };

  return (
    <div className="ps-wrapper">
      <div className="ps-header-content">
        <motion.h2
          className="ps-main-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Your Problems, Our Solutions
        </motion.h2>
        <motion.div
          className="ps-title-underline"
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        />
      </div>
      <motion.div
        className="ps-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {data.map((item, index) => (
          <motion.div className="ps-card" key={index} variants={itemVariants}>
            <div className="ps-problem-section">
              <div className="ps-icon-wrapper">{item.icon}</div>
              <h3 className="ps-problem-title">{item.problem}</h3>
            </div>
            <div className="ps-solution-section">
              <CheckCircle size={24} className="solution-icon" />
              <p className="ps-solution-text">{item.solution}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProblemsAndSolutions;