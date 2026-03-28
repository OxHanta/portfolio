import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { Ticker } from "@/components/Ticker";
import { IntroAnimation } from "@/components/IntroAnimation";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <main className="relative bg-white min-h-screen">
      {!introDone && <IntroAnimation onComplete={() => setIntroDone(true)} />}
      <CustomCursor />
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
