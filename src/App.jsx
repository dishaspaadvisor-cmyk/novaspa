

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Gallary from "./Pages/Gallary";
import Home from "./Pages/home";
import Offers from "./Pages/Offers";
import Service from "./Pages/service";
import FloatingButtons from './components/FloatingButton'
import Footer from "./components/Footer";
import OfferPopup from './components/OfferPopup'


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallary />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />

      </Routes>
      <Footer />
      <FloatingButtons />
      <OfferPopup />
    </BrowserRouter>
    
  );
}

export default App;
