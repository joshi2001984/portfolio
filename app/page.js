import Hero from "@/components/Hero";
import About from "@/components/About";
import TechnicalExpertise from "@/components/TechnicalExpertise";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <TechnicalExpertise />
      <Experience />
      <Education />
      <Projects />
      <Contact />
    </div>
  );
}
