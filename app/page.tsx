import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Animations from "@/components/Animations";
import { Campaign, Footer, Marquee, Process, Services, Story, WhatsAppFloat, Why } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Story />
        <Services />
        <Process />
        <Why />
        <Work />
        <Campaign />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Animations />
    </>
  );
}
