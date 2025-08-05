import Header from "../../Components/Header/Header";
import VideoWithTitle from "../../Components/Video_with_title/Video_with_title";
import ScrollingLogos from "../../Components/ScrollingLogos/ScrollingLogos";
import ImageAndText from "../../Components/Imageandtext/Imageandtext";
import "./Home.css";
import ThreeImageText from "../../Components/ThreeImageText/ThreeImageText";
import Footer from "../../Components/Footer/Footer";
import ContactUsCard from "../../Components/ContactUsCard/ContactUsCard";
import ContactCard from "../../Components/ContactCard/ContactCard";
import DreamHomeSolutions from "../../Components/DreamHomeSolutions/DreamHomeSolutions";
import ScrollingWords from "../../Components/ScrollingWords/ScrollingWords";
import AnimatedScrollWordsBackground from "../../Components/AnimatedScrollWordsBackground/AnimatedScrollWordsBackground";
import LineScroller from "../../Components/LineScroller/LineScroller";
import ArrowToTop from "../../Components/ArrowToTop/ArrowToTop";
const Home = () => {
  return (
    <div className="home">
      <LineScroller />
      <Header />
      <DreamHomeSolutions />
      <ScrollingWords />
      <ThreeImageText />
      <ImageAndText />
      <AnimatedScrollWordsBackground />
      <ContactCard />
      <ArrowToTop />
      <Footer />
    </div>
  );
};

export default Home;
