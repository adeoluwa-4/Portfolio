import { useState } from "react";
import { PageShell } from "./src/components/PageShell.jsx";
import { Chips, ImagePreview, ProjectCard, ProjectLinks } from "./src/components/ProjectCard.jsx";
import { Magnetic, Tilt } from "./src/components/interactions.jsx";
import { experience, featuredProjects, flagship, heroIcons, projects, skills } from "./src/data.js";

// Coming back from the Projects page should not replay the typing intro.
const cameFromThisSite = () => document.referrer.startsWith(`${window.location.origin}/projects`);

const IconRow = ({ className }) => (
  <div className={className}>
    {heroIcons.map((item) => {
      const isMail = item.href.startsWith("mailto:");
      return (
        <a
          key={item.label}
          href={item.href}
          target={isMail ? undefined : "_blank"}
          rel={isMail ? undefined : "noreferrer"}
          className="tile-animate flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          <img src={item.icon} alt="" className="h-6 w-6" />
          {item.label}
        </a>
      );
    })}
  </div>
);

export default function PortfolioWebsite() {
  const [preview, setPreview] = useState(null);
  const [skipIntro] = useState(cameFromThisSite);

  return (
    <PageShell page="home" className={skipIntro ? "skip-intro" : ""}>
      <section className="slide-panel relative z-10 overflow-hidden border-b border-white/10" style={{ animationDelay: "0.05s" }}>
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-36">
          <div className="grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-blue-300">
                Portfolio
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
                <span className="typing-line">
                  Hi, I’m <span className="typing-accent">Ade Adekoya</span>.
                </span>
                <br />
                <span className="hero-title typing-follow">
                  I build software that solves real problems with AI and thoughtful design.
                </span>
              </h1>
              <p className="hero-lead mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                From machine learning prediction systems to cloud deployed web apps, I like
                taking ideas from concept to production and continuously improving how they
                work.
              </p>
              <div className="hero-cta-row mt-8 flex flex-wrap gap-4">
                <Magnetic>
                  <a href="/projects/" className="btn btn-primary">
                    View Projects
                  </a>
                </Magnetic>
                <a href="#experience" className="btn">
                  My Experience
                </a>
                <a href="#contact" className="btn">
                  Contact Me
                </a>
              </div>
              <IconRow className="hero-icons-row mt-6 flex flex-wrap items-center gap-4" />
            </div>

            <div className="flex justify-center md:justify-end">
              <div data-spotlight className="float-card tile-animate w-full max-w-sm rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-6">
                  <p className="text-sm text-slate-400">Currently focused on</p>
                  <ul className="mt-4 space-y-3 text-sm text-slate-200">
                    <li>• AI powered products</li>
                    <li>• Machine learning systems</li>
                    <li>• Mobile experiences</li>
                    <li>• Practical software tools</li>
                  </ul>
                  <div className="mt-6 rounded-2xl bg-blue-400/10 p-4 text-sm text-blue-200">
                    Open to internships, software engineering roles, and product focused opportunities.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-12 pt-16 md:px-10" id="experience">
        <h2 className="scroll-reveal text-3xl font-semibold">Experience</h2>
        <div className="mt-8 space-y-5">
          {experience.map((item) => (
            <div
              key={item.role}
              data-spotlight
              className="scroll-reveal rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{item.role}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                    <p>{item.company}</p>
                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-slate-300">
                      {item.dates}
                    </span>
                  </div>
                </div>
                <div className="flex h-16 w-full shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white px-4 shadow-sm md:w-[260px]">
                  <img src={item.logo} alt={`${item.company} logo`} className="max-h-11 w-full object-contain" loading="lazy" />
                </div>
              </div>
              <p className="mt-3 leading-7 text-slate-300">{item.details}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-12 md:px-10" id="projects">
        <div className="scroll-reveal flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold">Top projects</h2>
          <a href="/projects/" className="text-link">
            See all {projects.length} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div data-spotlight className="scroll-reveal mt-8 grid items-center gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl lg:grid-cols-2">
          <div className="lg:py-4 lg:pl-2">
            <p className="text-sm opacity-60">Flagship project</p>
            <h3 className="mt-1.5 text-3xl font-semibold">{flagship.title}</h3>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">{flagship.description}</p>
            <Chips items={flagship.stats} className="mt-5" />
            <div className="mt-6 flex flex-wrap gap-3">
              <ProjectLinks project={flagship} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {flagship.images.map((image, index) => (
              <Tilt key={image.src} max={4} className={index === 0 ? "col-span-2" : ""}>
                <button
                  type="button"
                  onClick={() => setPreview(image)}
                  aria-label={`Enlarge: ${image.alt}`}
                  className="shot shot-framed"
                >
                  <img src={image.src} alt="" loading="lazy" className="shot-cover" />
                </button>
              </Tilt>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} onPreview={setPreview} delay={index * 80} />
          ))}
        </div>

        <div className="scroll-reveal mt-10 flex justify-center">
          <Magnetic>
            <a href="/projects/" className="btn btn-primary">
              See all projects
            </a>
          </Magnetic>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-12 md:px-10" id="about">
        <div className="grid gap-8 md:grid-cols-2">
          <div data-spotlight className="scroll-reveal rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
            <h2 className="text-2xl font-semibold">About Me</h2>
            <p className="mt-4 leading-7 text-slate-300">
              I like building things that feel clean, practical, and ambitious. My background
              blends software engineering, machine learning, and product thinking, which lets
              me move comfortably from idea to execution.
            </p>
            <p className="mt-4 leading-7 text-slate-300">
              Lately I’ve been focused on predictive systems, automation, and polished app
              experiences from machine learning products like World Cup 2026 Predictor to mobile and
              full stack tools that solve real problems.
            </p>
          </div>

          <div data-spotlight className="scroll-reveal rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl" style={{ "--reveal-delay": "90ms" }}>
            <h2 className="text-2xl font-semibold">Skills</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={skill}
                  className="chip-animate flex items-center gap-2 rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-sm text-slate-200"
                  style={{ animationDelay: `${0.12 + index * 0.025}s` }}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-blue-400/20 bg-blue-400/10 text-[0.65rem] uppercase tracking-[0.2em] text-blue-200">
                    {skill[0]}
                  </span>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ImagePreview image={preview} onClose={() => setPreview(null)} />
    </PageShell>
  );
}
