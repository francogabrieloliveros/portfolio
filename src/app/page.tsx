import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";

export default function Portfolio() {
  return (
    <>
      <Hero />
      <Skills />
      <section id="proof-of-work" className="wrap">
        <h2 className="h" data-reveal>
          Projects
        </h2>
        <Projects />
      </section>
      <Education />
      <About />
    </>
  );
}
