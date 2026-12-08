import { NavBar } from "../components/NavBar";
import { Hero } from "../components/Hero";
import { Focus } from "../components/Focus";
import { Experience } from "../components/Experience";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { Contact } from "../components/Contact";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Focus />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
