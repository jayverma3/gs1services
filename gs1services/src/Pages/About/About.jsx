import Header from "../../Components/Header/Header";
import "./About.css";
import Footer from "../../Components/Footer/Footer";
import LineScroller from "../../Components/LineScroller/LineScroller";
import ArrowToTop from "../../Components/ArrowToTop/ArrowToTop";
import About_heading from "../../Components/About_heading/About_heading";
import About_heading_one from "../../Components/About_heading_one/About_heading_one";
import OurCommitment from "../../Components/OurCommitment/OurCommitment";
import ProblemsAndSolutions from "../../Components/ProblemsAndSolutions/ProblemsAndSolutions";
const About = () => {
  return (
    <div className="about">
      <LineScroller />
      <Header />
      <ArrowToTop />
      <About_heading_one />
      <OurCommitment />
      <About_heading />
      <Footer />
    </div>
  );
};

export default About;
