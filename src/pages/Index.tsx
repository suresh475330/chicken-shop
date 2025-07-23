import Hero from "@/components/Hero";
import ChickenTypes from "@/components/ChickenTypes";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ChickenTypes />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
