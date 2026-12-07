import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import WhyAyeDev from "@/components/WhyAyeDev";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const { hash } = useLocation();

  // Scroll to a section when arriving via a link like /#contact
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView();
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <HowItWorks />
        <Services />
        <WhyAyeDev />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
