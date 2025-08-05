import Header from "../../Components/Header/Header";
import VideoWithTitle from "../../Components/Video_with_title/Video_with_title";
import ScrollingLogos from "../../Components/ScrollingLogos/ScrollingLogos";
import ImageAndText from "../../Components/Imageandtext/Imageandtext";
import "./About.css";
import ThreeImageText from "../../Components/ThreeImageText/ThreeImageText";
import Footer from "../../Components/Footer/Footer";
import ContactUsCard from "../../Components/ContactUsCard/ContactUsCard";
import DreamHomeSolutions from "../../Components/DreamHomeSolutions/DreamHomeSolutions";
import ScrollingWords from "../../Components/ScrollingWords/ScrollingWords";
import AnimatedScrollWordsBackground from "../../Components/AnimatedScrollWordsBackground/AnimatedScrollWordsBackground";
import LineScroller from "../../Components/LineScroller/LineScroller";
import ArrowToTop from "../../Components/ArrowToTop/ArrowToTop";
import About_heading from "../../Components/About_heading/About_heading";
import About_heading_one from "../../Components/About_heading_one/About_heading_one";
const About = () => {
  return (
    <div className="about">
      <LineScroller />
      <Header />
      <ArrowToTop />
      <About_heading_one />
      <About_heading />
      <Footer />
    </div>
  );
};

export default About;
