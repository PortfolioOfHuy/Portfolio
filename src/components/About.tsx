import { site } from "@/data/site";

export function About() {
  return (
    <section id="about" className="border-t border-line bg-paper-dark/50">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-ink-faint">
              About
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl">
              How I work
            </h2>
          </div>
          <div className="space-y-5 leading-relaxed text-ink-muted">
            <p>
              I&apos;m {site.name}, a {site.role.toLowerCase()} based in{" "}
              {site.location}. I enjoy taking ideas from rough sketches to
              production — designing schemas, writing APIs, and shaping interfaces
              that feel fast and intentional.
            </p>
            <p>
              My stack leans toward TypeScript across the board: Next.js and React
              on the front, Node.js services on the back, with PostgreSQL or
              MongoDB depending on the problem. I value readable code, sensible
              abstractions, and shipping in small, testable increments.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m usually reading about system design,
              refining side projects, or exploring new tools that might simplify
              how teams ship software.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
