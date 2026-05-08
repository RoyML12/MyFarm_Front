import React from "react";
import Navbar from "../components/Landing/Navbar";
import HeroSection from "../components/Landing/Hero";
import ProductCarousel from "../components/Landing/ProductCarousel";
import Steps from "../components/Landing/Steps";
import FeaturesFlow from "../components/Landing/FeaturesFlow";
import VisionMision from "../components/Landing/VisionMision";
import ProductsSection from "../components/Landing/ProductsSection";
import HowToBuy from "../components/Landing/HowToBuy";
import Footer from "../components/Landing/Footer";

function LandingPage() {
  return (
    <>
      <Navbar />

      <section id="inicio">
        <HeroSection />
      </section>

      <section id="productos">
        <ProductCarousel />
      </section>

      <section id="pasos">
        <Steps />
      </section>

      <section id="beneficios">
        <FeaturesFlow />
      </section>

      <section id="nosotros">
        <VisionMision />
      </section>

      <section id="catalogo">
        <ProductsSection />
      </section>

      <section id="como-comprar">
        <HowToBuy />
      </section>

      <section id="contacto">
        <Footer />
      </section>
    </>
  );
}

export default LandingPage;