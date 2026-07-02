import { site } from "@/data/site";
import { RevealOnScroll } from "./RevealOnScroll";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <RevealOnScroll>
        <div className="rounded-2xl border border-line bg-paper px-8 py-12 md:px-12 md:py-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-faint">
            Contact
          </p>
          <h2 className="mt-3 max-w-lg font-serif text-3xl tracking-tight text-ink md:text-4xl">
            Open to interesting projects and collaborations
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink-muted">
            The fastest way to reach me is email. You can also browse my open-source
            work on GitHub.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              {site.email}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink-muted"
            >
              github.com/PortfolioOfHuy
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <RevealOnScroll as="footer" className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.name}. Built with Next.js.</p>
        <p>{site.role}</p>
      </div>
    </RevealOnScroll>
  );
}
