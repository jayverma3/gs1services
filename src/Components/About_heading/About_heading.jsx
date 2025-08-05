import React, { useEffect, useRef } from "react";
import "./About_heading.css";
const services = [
  {
    id: 1,
    title: "Skilled Craftsmanship",
  },
  {
    id: 2,
    title: "Licensed & Insured",
  },
  {
    id: 3,
    title: "24/7 Emergency Service",
  },
  {
    id: 4,
    title: "18+ Years of Experience",
  },
  {
    id: 5,
    title: "Full-Service Solutions",
  },
  {
    id: 6,
    title: "Clear Communication",
  },
  {
    id: 7,
    title: "On-Time, On-Budget",
  },
  {
    id: 8,
    title: "Customized for You",
  },
  {
    id: 9,
    title: "Clean & Respectful Crews",
  },
  {
    id: 10,
    title: "Customer Satisfaction Guaranteed",
  },
  {
    id: 10,
    title: "Free Estimates",
  },
  {
    id: 10,
    title: "Quality Materials",
  },
];

const About_heading = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.9,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
        } else {
          entry.target.classList.remove("animate");
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <section className="ah-three-image-text-container">
      <h2 className="ah-main-heading">Why Choose G-1 Services ?</h2>
      <hr className="home-title-line" />
      <p className="ah-subheading">
        We have solution for all your property needs, from basement finishing to
        roofing services. Our team of experts is dedicated to delivering
        high-quality workmanship and exceptional customer service. Whether
        you're looking to enhance your home's interior or exterior, we have the
        skills and experience to bring your vision to life.
      </p>
      <div className="ah-cards-container">
        {services.map(({ id, title }, index) => (
          <div
            key={id}
            className="ah-card"
            ref={(el) => (cardsRef.current[index] = el)}
          >
            <div className="ah-card-text">
              <h3 className="ah-card-title">{title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About_heading;
