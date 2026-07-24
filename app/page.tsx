import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Research from "@/components/Research";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Research />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
