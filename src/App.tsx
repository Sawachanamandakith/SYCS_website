import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavLinkClick = (link: string) => {
    setActive(link);
    scrollTo(link.toLowerCase());
  };

  return (
    <div className="site-shell" style={{ fontFamily: "'Segoe UI', sans-serif", color: "#fff" }}>
      <div className="content-shell">
        <Navbar
          active={active}
          scrolled={scrolled}
          onNavLinkClick={handleNavLinkClick}
          onCtaClick={() => scrollTo("contact")}
        />
        <Hero scrollTo={scrollTo} />
        <Services />
        <Portfolio />
        <About />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
