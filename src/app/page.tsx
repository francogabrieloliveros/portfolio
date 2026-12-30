import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Qualifications } from "@/components/sections/Qualifications";

export default function Portfolio() {
  return (
    <>
      <Hero />
      <Qualifications />
      <Skills />
      <section id="proof-of-work" className="wrap">
        <h2 className="h" data-reveal>
          Projects
        </h2>
        <Projects />
      </section>
      <About />
    </>
  );
}
