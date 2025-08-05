import React, { useEffect, useRef } from "react";
import "./About_heading_one.css";
import { Underline } from "lucide-react";
const services = [
  {
    id: 1,
    title: "Driven by Purpose",
  },
  {
    id: 2,
    title: "Simple, transparent, and focused",
  },
  {
    id: 3,
    title: "Innovation. Integrity. Impact.",
  },
  {
    id: 4,
    title: " Built on Trust",
  },
  {
    id: 5,
    title: "Craftsmanship You Can Count On",
  },
  {
    id: 6,
    title: "Quality You Can See",
  },
];

const About_heading_one = () => {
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
      <h2 className="ah-main-heading">About G-1 Services ?</h2>
      <hr className="home-title-line" />
      <p className="ah-subheading">
        At <strong>G-1 Services Group Inc.</strong>, we believe every home
        deserves <strong>quality, durability</strong>, and{" "}
        <strong>craftsmanship you can trust</strong>.
        <br />
        <br />
        Proudly serving communities across the USA, we specialize in{" "}
        <strong>
          complete exterior and interior construction solutions
        </strong>{" "}
        tailored to your vision and budget.
        <br />
        <br />
        From protecting your home with expert 🏠 <strong>Roofing</strong>, 🧱{" "}
        <strong>Siding</strong>, 🪟 <strong>Windows</strong>, and 🌧️{" "}
        <strong>Gutters</strong> — to transforming your living spaces with
        beautiful 🛁 <strong>Kitchen</strong>, 🚿 <strong>Bathroom</strong>, and
        🪵 <strong>Deck</strong> renovations — <strong>we do it all</strong>.
        <br />
        <br />
        Our skilled team also delivers precise 🧱{" "}
        <strong>Concrete Services</strong> — strong, durable, and fully
        customized solutions for{" "}
        <strong>driveways, patios, foundations, sidewalks</strong>, and more —
        built to last and impress.
        <br />
        <br />
        With <strong>years of experience</strong>, licensed professionals, and a
        deep commitment to customer satisfaction, we turn houses into{" "}
        <strong>dream homes — one project at a time</strong>.
        <br />
        <br />
        Whether it's a quick fix or a full remodel, we're here to{" "}
        <strong>build it right the first time</strong>.
        <br />
        <br />
        <em>Let’s build something great together.</em>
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

export default About_heading_one;
