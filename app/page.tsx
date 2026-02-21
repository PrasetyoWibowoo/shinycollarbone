import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Products from "@/components/Products";
import HowToOrder from "@/components/HowToOrder";
import About from "@/components/About";
import Footer from "@/components/Footer";
import FullPageScroll from "@/components/FullPageScroll";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      <FullPageScroll>
        <section id="hero" className="h-screen overflow-hidden flex flex-col">
          <Hero />
          <Marquee />
        </section>
        <section id="products" className="h-screen overflow-hidden">
          <Products />
        </section>
        <section id="order" className="h-screen overflow-hidden">
          <HowToOrder />
        </section>
        <section id="about" className="h-screen overflow-hidden">
          <About />
        </section>
        <section className="h-screen overflow-hidden">
          <Footer />
        </section>
      </FullPageScroll>
    </main>
  );
}
