import { Button } from "@/components/Button";
import { CaseStudy } from "@/components/CaseStudy";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillsGrid } from "@/components/SkillsGrid";
import {
  ArrowRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "@/components/icons";
import {
  leadProject,
  secondaryProjects,
  capabilities,
  education,
  site,
} from "@/lib/data";

export default function Portfolio() {
  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section id="hero" className="px-4 pb-16 pt-36 sm:px-6 sm:pt-44">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-ink/45">
            — portfolio 2026
          </p>

          <h1 className="font-display mt-5 max-w-4xl text-4xl leading-[1.08] sm:text-6xl">
            Hi Franco here!
          </h1>

          {/* Neutral statement — body font, not the display face. */}
          <p className="mt-7 max-w-2xl text-base font-light leading-relaxed text-ink/65 sm:text-lg">
            {site.claim}
          </p>

          <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
            <Button
              href={site.resumeHref}
              external
              icon={<DownloadIcon className="h-4 w-4" />}
            >
              Resume
            </Button>
            <Button href={site.github} external>
              <GithubIcon className="h-4 w-4" />
            </Button>
            <Button href={site.linkedin} external>
              <LinkedinIcon className="h-4 w-4" />
            </Button>
            <Button
              href={`mailto:${site.email}`}
              icon={<MailIcon className="h-4 w-4" />}
            >
              Email
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Skills
      {/* ---------------------------------------------------------------- */}
      <section>
        <div className="mx-auto max-w-5xl py-24 sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-ink/45">
            Skills
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl">
            What&apos;s underneath
          </h2>
          <div className="mt-8">
            <SkillsGrid />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Projects
      {/* ---------------------------------------------------------------- */}
      <section id="proof-of-work" className="px-4 pb-28 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.3em] text-ink/45">
            Proof of Work
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-4xl sm:text-5xl">
            Built to hold up under real traffic.
          </h1>
        </div>

        <div className="mx-auto max-w-5xl py-20 sm:px-6">
          <CaseStudy project={leadProject} />
        </div>

        <div className="mx-auto max-w-5xl py-24 sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-ink/45">
            More projects
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl">
            Secondary cases
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* About                                                            */}
      {/* ---------------------------------------------------------------- */}
      <section id="about" className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em] text-ink/45">
            About
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-4xl sm:text-5xl">
            What I can build for you.
          </h1>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {capabilities.map((cap) => (
              <div key={cap.title} className="rigid-frame bg-paper/70 p-6">
                <span className="h-2 w-2 rounded-full bg-teal" />
                <h2 className="font-display mt-4 text-lg">{cap.title}</h2>
                <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="rigid-frame relative overflow-hidden bg-ink p-8 text-mist sm:p-12">
              <span
                aria-hidden="true"
                className="liquid-blob absolute -bottom-20 -right-20 h-64 w-64 bg-teal/20"
              />
              <p className="relative text-xs uppercase tracking-[0.3em] text-teal">
                Philosophy
              </p>
              <p className="font-display relative mt-4 max-w-2xl text-2xl leading-snug sm:text-3xl">
                Concurrency is the part most people skip until it breaks. I
                don&apos;t skip it.
              </p>
              <p className="relative mt-6 max-w-2xl text-sm font-light leading-relaxed text-mist/70 sm:text-base">
                I&apos;m a Computer Science student at the University of the
                Philippines Los Baños who cares more about what happens when 50
                people hit a system at once than what happens in the demo with
                one. That habit — building for the real load, not the happy path
                — is what I&apos;m carrying from real-time backend work into AI
                engineering: pipelines and LLM integrations that stay correct
                and responsive once actual users show up.
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs uppercase tracking-[0.3em] text-ink/45">
              Education
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl">
              Background
            </h2>

            <div className="mt-8 space-y-4">
              {education.map((item) => (
                <div
                  key={item.school}
                  className="rigid-frame flex flex-col gap-4 bg-paper/70 p-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-display text-lg">{item.school}</h3>
                    {item.detail && (
                      <p className="text-sm font-light text-ink/60">
                        {item.detail}
                      </p>
                    )}
                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-ink/40">
                      {item.location} · {item.period}
                    </p>
                  </div>
                  {item.tags && (
                    <div className="flex flex-wrap gap-1.5 sm:max-w-xs sm:justify-end">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-ink/10 px-2.5 py-1 text-xs text-ink/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 pb-28 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <Button
              href={site.linkedin}
              external
              icon={<LinkedinIcon className="h-4 w-4" />}
            >
              Connect with me on LinkedIn
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
