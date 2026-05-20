import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Offer from "@/components/Offer";
import Natoli from "@/components/Natoli";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Nav active="home" />
      <Hero />
      <Offer />
      <Natoli />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
