import { site, skills } from "@/data/site";
import { Avatar } from "./Avatar";
import { RevealOnScroll } from "./RevealOnScroll";

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 7 10-7" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <p className="animate-fade-up mb-4 text-sm font-medium uppercase tracking-[0.2em] text-ink-faint">
            {site.role}
          </p>
          <h1 className="animate-fade-up-delay-1 font-serif text-4xl leading-[1.1] tracking-tight text-ink md:text-6xl">
            {site.headline}
          </h1>
          <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            {site.bio}
          </p>
          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-muted"
            >
              <MailIcon />
              Email me
            </a>
          </div>
          <p className="mt-6 text-sm text-ink-faint">{site.location}</p>
        </div>

        <div className="animate-fade-up-delay-2 mx-auto md:mx-0">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full border border-line bg-paper-dark" />
            <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-paper shadow-[0_8px_30px_rgba(28,27,25,0.08)] md:h-52 md:w-52">
              <Avatar
                src={site.avatar}
                alt={`Portrait of ${site.name}`}
                initials="LH"
              />
            </div>
          </div>
        </div>
      </div>

      <RevealOnScroll delay={400}>
        <div className="mt-16 flex flex-wrap gap-2 border-t border-line pt-8">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-accent-light px-3 py-1 text-xs font-medium tracking-wide text-accent"
            >
              {skill}
            </span>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
