import Image from "next/image";
import Hero from "./sections/Hero";
import About from "./sections/About";
import WhyUs from "./sections/WhyUs";
import Enquire from "./sections/Enquire";
import Gallery from "./sections/Gallery";

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <About />
        <WhyUs />
        <Gallery />
        <Enquire/>
      </main>
    </>
  );
}
