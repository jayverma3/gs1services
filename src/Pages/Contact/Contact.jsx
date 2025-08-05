import React from "react";
import "./Contact.css";
import ContactUsCard from "../../Components/ContactUsCard/ContactUsCard";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import LineScroller from "../../Components/LineScroller/LineScroller";
import ArrowToTop from "../../Components/ArrowToTop/ArrowToTop";

const Contact = () => {
  return (
    <div className="contact-page">
      <LineScroller />
      <Header />
      <main>
        <ContactUsCard />
      </main>
      <ArrowToTop />
      <Footer />
    </div>
  );
};

export default Contact;