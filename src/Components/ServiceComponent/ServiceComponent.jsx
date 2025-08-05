import React, { useEffect, useRef } from "react";
import "./ServiceComponent.css";
import basement from "../../assets/images/basement.jpg";
import clock from "../../assets/images/siding.png";
import roofing from "../../assets/images/roof.jpg";
const services = [
  {
    id: 1,
    title: "Basement Finishing & Remodeling",
    description:
      "Transform your basement into a beautiful, functional living space with our expert finishing and remodeling services. From cozy family rooms to home offices or entertainment areas, we bring your vision to life with quality craftsmanship and attention to detail.",
    image: basement,
  },
  {
    id: 2,
    title: "Siding Installation & Repair",
    description:
      "Protect and enhance your home's exterior with our professional siding installation and repair services. We offer durable, weather-resistant solutions that improve curb appeal while increasing energy efficiency and value.",
    image: clock,
  },
  {
    id: 3,
    title: "Roofing Services",
    description:
      "Ensure your home stays safe and secure with our expert roofing services. From new installations to repairs and replacements, we provide durable, weatherproof solutions tailored to your needs and built to last. ",
    image: roofing,
  },
];

const ServiceComponent = () => {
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
    <section className="sc-image-text-container">
      <h2 className="main-heading">Comprehensive Property Services</h2>
      <p className="subheading">
        Offering expert real estate and property services in Livonia, MI 48150,
        USA.
      </p>
      <div className="sc-cards-container">
        {services.map(({ id, title, description, image }, index) => (
          <div
            key={id}
            className="card"
            ref={(el) => (cardsRef.current[index] = el)}
          >
            <img src={image} alt={title} className="card-image" />
            <div className="card-text">
              <h3 className="card-title">{title}</h3>
              <p className="card-description">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceComponent;
