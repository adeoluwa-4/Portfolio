import { useEffect, useRef } from "react";
import { Tilt } from "./interactions.jsx";

export const Chips = ({ items, className = "" }) => (
  <ul className={`flex flex-wrap gap-2 text-xs ${className}`}>
    {items.map((item) => (
      <li key={item} className="rounded-full border border-white/15 px-3 py-1">
        {item}
      </li>
    ))}
  </ul>
);

export const ProjectLinks = ({ project }) => (
  <>
    {project.link ? (
      <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-small btn-primary">
        {project.linkLabel}
      </a>
    ) : null}
    <a
      href={project.code}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.title} on GitHub`}
      className="btn btn-small"
    >
      GitHub
    </a>
  </>
);

export function ProjectCard({ project, onPreview, delay = 0, ...rest }) {
  const image = project.images?.[0];
  return (
    <Tilt id={project.id} max={4} className="scroll-reveal" style={{ "--reveal-delay": `${delay}ms` }} {...rest}>
      <article data-spotlight className="project-card">
        {image ? (
          <button type="button" onClick={() => onPreview(image)} aria-label={`Enlarge: ${image.alt}`} className="shot">
            <img src={image.src} alt="" loading="lazy" className={`shot-${project.fit}`} />
          </button>
        ) : null}
        <div className="flex flex-1 flex-col p-6">
          {project.icon ? <img src={project.icon} alt="" className="mb-4 h-10 w-10" /> : null}
          <p className="text-xs opacity-60">{project.kind}</p>
          <h3 className="mt-1.5 text-xl font-semibold">{project.title}</h3>
          <p className="mt-3 text-sm leading-6">{project.description}</p>
          <Chips items={project.tech} className="mb-6 mt-5" />
          <div className="mt-auto flex flex-wrap gap-3">
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Tilt>
  );
}

/** Enlarged screenshot. A native dialog brings focus trapping and Escape to close with it. */
export function ImagePreview({ image, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (image && !dialog.open) dialog.showModal();
    if (!image && dialog.open) dialog.close();
  }, [image]);

  return (
    <dialog
      ref={ref}
      aria-label={image?.alt}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="preview"
    >
      {image ? (
        <figure className="relative p-4">
          <button type="button" aria-label="Close preview" onClick={onClose} className="preview-close">
            ✕
          </button>
          <img src={image.src} alt={image.alt} className="mx-auto max-h-[78vh] max-w-full rounded-xl object-contain" />
          <figcaption className="mt-4 text-center text-sm">{image.alt}</figcaption>
        </figure>
      ) : null}
    </dialog>
  );
}
