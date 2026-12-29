import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Impact from "@/components/Impact";
import Brands from "@/components/Brands";
import Services from "@/components/Services";
import Tools, { AiTools } from "@/components/Tools";
import Contact from "@/components/Contact";
import Film from "@/components/Film";
import ScrollStory from "@/components/ScrollStory";

/** The order of the sections is the order of the shots in lib/film.ts. */
export default function Home() {
  return (
    <>
      <Film />
      <main className="home">
        <Hero />
        <Experience />
        <About />
        <Impact />
        <Brands />
        <Projects />
        <Services />
        <Tools />
        <AiTools />
        <Contact />
        <ScrollStory />
      </main>
    </>
  );
}
