import Header from "../../Components/Header/Header";
import VideoWithTitle from "../../Components/Video_with_title/Video_with_title";
import ScrollingLogos from "../../Components/ScrollingLogos/ScrollingLogos";
import ImageAndText from "../../Components/Imageandtext/Imageandtext";

import "./Listings.css";
import ThreeImageText from "../../Components/ThreeImageText/ThreeImageText";
import Footer from "../../Components/Footer/Footer";
import ContactUsCard from "../../Components/ContactUsCard/ContactUsCard";
import DreamHomeSolutions from "../../Components/DreamHomeSolutions/DreamHomeSolutions";
import ScrollingWords from "../../Components/ScrollingWords/ScrollingWords";
import AnimatedScrollWordsBackground from "../../Components/AnimatedScrollWordsBackground/AnimatedScrollWordsBackground";
const Listings = () => {
  return (
    <div className="listings">
      <Header />
      <ContactUsCard />
      <Footer />
    </div>
  );
};

export default Listings;
