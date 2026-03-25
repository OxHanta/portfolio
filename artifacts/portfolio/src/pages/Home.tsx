import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { VideoPlayer } from "@/components/VideoPlayer";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-background min-h-screen">
      <div className="bg-noise" />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <VideoPlayer />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
