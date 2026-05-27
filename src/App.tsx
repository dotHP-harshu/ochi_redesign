import Eyes from "./components/Eyes";
import AboutSection from "./components/AboutSection";
import HeroSection from "./components/HeroSection";
import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import "locomotive-scroll/dist/locomotive-scroll.css";

import LocomotiveScroll from "locomotive-scroll";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll();
    return () => {
      locomotiveScroll.destroy();
    };
  }, []);
  return (
    <div>
      <Navbar />
      <HeroSection />
      <Marquee />
      <AboutSection />
      <Eyes />
    </div>
  );
}

export default App;
