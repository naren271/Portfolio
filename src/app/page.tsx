import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Services from "@/components/Services";
import Tools from "@/components/Tools";
import Contact from "@/components/Contact";
import ScrollStory from "@/components/ScrollStory";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Tools />
      <Contact />
      <ScrollStory />
    </main>
  );
}
