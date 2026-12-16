import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import BridalGallery from "@/components/BridalGallery";
import CinematicShowcase from "@/components/CinematicShowcase";
import Packages from "@/components/Packages";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      <div className="w-full">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <BridalGallery />
        <CinematicShowcase />
        <Packages />
        <Testimonials />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
