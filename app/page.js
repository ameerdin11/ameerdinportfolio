import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { About, Skills, Projects, Experience, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
