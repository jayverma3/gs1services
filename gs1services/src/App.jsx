import "./App.css";
import "./themes.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Listings from "./Pages/Listings/Listings";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import ChatBot from "./Components/ChatBot/ChatBot";

import Services from "./Pages/Services/Services";
import ServiceRoof from "./Pages/Service/ServiceRoof";
import ServiceSiding from "./Pages/Service/ServiceSiding";
import ServiceDecks from "./Pages/Service/ServiceDecks";
import ServiceWindows from "./Pages/Service/ServiceWindows";
import ServiceGutters from "./Pages/Service/ServiceGutters";
import ServiceKitchen from "./Pages/Service/ServiceKitchen";
import ServiceBasement from "./Pages/Service/ServiceBasement";
import ServiceBathroom from "./Pages/Service/ServiceBathroom";
import ServiceConcrete from "./Pages/Service/ServiceConcrete";
import ServiceInsulation from "./Pages/Service/ServiceInsulation";
import ServiceSubcatagoryPage from "./Pages/ServiceSubcatagory/ServiceSubcatagoryPage";

function App() {
  return (
    <Router basename="/">
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service-roof" element={<ServiceRoof />} />
          <Route path="/service-siding" element={<ServiceSiding />} />
          <Route path="/service-decks" element={<ServiceDecks />} />
          <Route path="/service-windows" element={<ServiceWindows />} />
          <Route path="/service-gutters" element={<ServiceGutters />} />
          <Route path="/service-kitchen" element={<ServiceKitchen />} />
          <Route path="/service-basement" element={<ServiceBasement />} />
          <Route path="/service-bathroom" element={<ServiceBathroom />} />
          <Route path="/service-concrete" element={<ServiceConcrete />} />
          <Route path="/service-insulation" element={<ServiceInsulation />} />
          <Route
            path="/services/:service"
            element={<ServiceSubcatagoryPage />}
          />
          <Route path="/investments" element={<div>Investments</div>} />
        </Routes>
        <ChatBot />
      </div>
    </Router>
  );
}

export default App;
