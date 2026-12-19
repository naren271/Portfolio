import Hero from "@/components/Hero";
import ScrollExpand from "@/components/ScrollExpand";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <ScrollExpand />
      <Experience />
      <Contact />
    </main>
  );
}
