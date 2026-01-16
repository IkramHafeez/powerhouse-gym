import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Plan from "@/components/Plan";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services /> {/* Classes */}
        <About />
        <Plan />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
