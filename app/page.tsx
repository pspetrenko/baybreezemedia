import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import ModernTools from "@/components/ModernTools";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <ModernTools />
        <Experience />
        <Testimonials />
        <Process />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
