import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Services from "@/components/Services";
import Tools from "@/components/Tools";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Tools />
      <About />
      <Services />
      <Projects />
      <Contact />
    </main>
  );
}
