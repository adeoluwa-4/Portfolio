import { useEffect, useState } from "react";
import { PageShell } from "../components/PageShell.jsx";
import { ImagePreview, ProjectCard } from "../components/ProjectCard.jsx";
import { Tilt } from "../components/interactions.jsx";
import { filters, links, projects } from "../data.js";

const matches = (project, filter) => filter === "all" || project.tags.includes(filter);

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const [preview, setPreview] = useState(null);
  const count = projects.filter((project) => matches(project, filter)).length;

  // A nav link can point at a card that the current filter is hiding.
  useEffect(() => {
    const showAll = () => {
      setFilter("all");
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    };
    window.addEventListener("hashchange", showAll);
    return () => window.removeEventListener("hashchange", showAll);
  }, []);

  return (
    <PageShell page="projects">
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-12 pt-32 md:px-10 md:pt-40">
        <h1 className="text-4xl font-semibold leading-tight md:text-6xl">Projects</h1>
        <p className="mt-4 max-w-2xl leading-7 md:text-lg">
          My strongest work comes first, followed by smaller builds where I explore model
          routing, computer vision, learning tools, and explainable matching.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className="filter"
            >
              {item.label}
            </button>
          ))}
          <p role="status" className="ml-2 text-sm opacity-60">
            {count} projects
          </p>
        </div>

        {/* Filtered cards are hidden, not removed, so the scroll observers keep working. */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPreview={setPreview}
              delay={(index % 2) * 80}
              hidden={!matches(project, filter)}
            />
          ))}
          <Tilt max={4} className="scroll-reveal" hidden={filter !== "all"}>
            <a href={links.github} target="_blank" rel="noreferrer" data-spotlight className="project-card github-card">
              <span className="text-xl font-semibold">Everything else is on GitHub</span>
              <span className="mt-2 text-sm leading-6 opacity-70">
                Coursework, experiments, and the code behind this site.
              </span>
              <span aria-hidden="true" className="github-arrow">
                ↗
              </span>
            </a>
          </Tilt>
        </div>
      </section>
      <ImagePreview image={preview} onClose={() => setPreview(null)} />
    </PageShell>
  );
}
