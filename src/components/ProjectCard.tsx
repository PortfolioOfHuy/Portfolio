import type { Project } from "@/data/site";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="group border-t border-line py-10 first:border-t-0 first:pt-0 md:py-12">
      <div className="grid gap-6 md:grid-cols-[3rem_1fr] md:gap-10">
        <span className="font-serif text-2xl text-ink-faint md:text-3xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-serif text-2xl tracking-tight md:text-3xl">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink transition-colors hover:text-accent"
              >
                {project.title}
              </a>
            </h3>
            <span className="text-sm text-ink-faint">{project.year}</span>
          </div>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-line px-2.5 py-1 text-xs text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-sm font-medium text-accent underline-offset-4 transition-colors hover:underline"
          >
            Visit site →
          </a>
        </div>
      </div>
    </article>
  );
}
