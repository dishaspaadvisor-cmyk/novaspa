
import { Link } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Gallary from "./Gallary";
import Offers from "./Offers";
import Service from "./service";
import HeroSlider from '../components/HeroSlider'


const Home = () => {
  return (
    <main>
      <HeroSlider />
      <About />
      <Service />
      <Gallary />
      <Offers />
      <Contact />
    </main>
  );
};

export default Home;
