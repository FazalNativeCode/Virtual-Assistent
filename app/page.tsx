import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import Hero2 from "@/components/Hero2";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <WhyChooseUs />
      <Services />
      <Hero2 />
      <FAQ />
      <Testimonials />
      <Pricing />
      <Blog />
      <Footer />
    </main>
  );
}
