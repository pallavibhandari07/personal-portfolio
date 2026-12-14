import { Link } from "react-router-dom";

export function ProjectNavigation({ project, prevProject, nextProject }) {
  const isAi = project.category === "AI / GenAI";
  const backTarget = isAi ? "/#ai" : "/#web";
  const backLabel = isAi
    ? "← Back to Selected AI Projects"
    : "← Back to Selected Web Projects";

  return (
    <section className="room-ink px-[var(--pad)] py-16 sm:py-24 border-t border-[var(--rule)]">
      <div className="max-w-[1400px] mx-auto space-y-14">
        {/* Direct Links Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-10 border-b border-[var(--rule)]">
          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm uppercase tracking-[0.14em]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lk-wave text-[var(--ink)]"
            >
              View Source Code ↗
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-wave text-[var(--mu)] hover:text-[var(--ink)] transition-colors"
              >
                Live Demo ↗
              </a>
            )}
          </div>

          <Link
            to={backTarget}
            className="lk-wave text-xs sm:text-sm uppercase tracking-[0.14em] text-[var(--ink)]"
          >
            {backLabel}
          </Link>
        </div>

        {/* Siman.li-inspired Prev / Next Pager */}
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-baseline"
        >
          <div>
            {prevProject && (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group inline-block focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]"
              >
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[var(--lt)]">
                  ← Prev:
                </span>
                <span className="mt-1 block font-serif text-2xl sm:text-3xl text-[var(--ink)] transition-all duration-300 group-hover:italic group-hover:-translate-x-1.5">
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>

          <div className="sm:text-right">
            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group inline-block focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]"
              >
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[var(--lt)]">
                  Next →
                </span>
                <span className="mt-1 block font-serif text-2xl sm:text-3xl text-[var(--ink)] transition-all duration-300 group-hover:italic group-hover:translate-x-1.5">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </section>
  );
}
