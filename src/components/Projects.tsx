import { featuredProjects } from "@/data/site";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <div className="mb-12 max-w-xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-faint">
          Selected work
        </p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl">
          Three projects I&apos;m proud of
        </h2>
        <p className="mt-4 leading-relaxed text-ink-muted">
          Client projects across transport, food retail, and interior design —
          built end to end from backend to polished frontend.
        </p>
      </div>
      <div>
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
