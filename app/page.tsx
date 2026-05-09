import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BreathingDivider from "@/components/BreathingDivider";
import About from "@/components/About";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import Ratings from "@/components/Ratings";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Hours from "@/components/Hours";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BreathingDivider />
      <About />
      <BreathingDivider flip />
      <Services />
      <BreathingDivider />
      <HowItWorks />
      <WhyChooseUs />
      <Ratings />
      <BreathingDivider flip />
      <Reviews />
      <BreathingDivider />
      <Gallery />
      <Hours />
      <Contact />
      <Footer />
    </main>
  );
}
