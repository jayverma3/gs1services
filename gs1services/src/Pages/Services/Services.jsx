import Header from "../../Components/Header/Header";
import VideoWithTitle from "../../Components/Video_with_title/Video_with_title";
import ScrollingLogos from "../../Components/ScrollingLogos/ScrollingLogos";
import ImageAndText from "../../Components/Imageandtext/Imageandtext";

import "./Services.css";
import ThreeImageText from "../../Components/ThreeImageText/ThreeImageText";
import Footer from "../../Components/Footer/Footer";
import ContactUsCard from "../../Components/ContactUsCard/ContactUsCard";
import DreamHomeSolutions from "../../Components/DreamHomeSolutions/DreamHomeSolutions";
import ScrollingWords from "../../Components/ScrollingWords/ScrollingWords";
import AnimatedScrollWordsBackground from "../../Components/AnimatedScrollWordsBackground/AnimatedScrollWordsBackground";
import LineScroller from "../../Components/LineScroller/LineScroller";
import ArrowToTop from "../../Components/ArrowToTop/ArrowToTop";
import ImageSlider from "../../Components/ImageSlider/ImageSlider";

import ServiceImageText from "../../Components/ServiceImageText/ServiceImageText.jsx";
import OurServices from "../../Components/OurServices/OurServices.jsx";
import ProblemsAndSolutions from "../../Components/ProblemsAndSolutions/ProblemsAndSolutions.jsx";
const Services = () => {
  return (
    <div className="services">
      <LineScroller />
      <Header />
      <OurServices />
      <ProblemsAndSolutions />
      <ArrowToTop />
      <Footer />
    </div>
  );
};

export default Services;
