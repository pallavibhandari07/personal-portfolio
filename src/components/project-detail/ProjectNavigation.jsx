import { Link } from "react-router-dom";

export function ProjectNavigation({ project, prevProject, nextProject }) {
  const isAi = project.category === "AI / GenAI";
  const backTarget = isAi ? "/#ai" : "/#web";
  const backLabel = isAi
    ? "← Back to Selected AI Projects"
    : "← Back to Selected Web Projects";

  return (
    <section
      className="px-[var(--solin-gutter)] py-16 sm:py-24 bg-[#0C0C0D] text-[#F3F3F0] border-t border-white/12"
      style={{
        "--ink": "#F3F3F0",
        "--mu": "#9E9EA6",
        "--lt": "#72727A",
        "--rule": "rgba(255,255,255,0.12)",
      }}
    >
      <div className="max-w-[1400px] mx-auto space-y-14">
        {/* Direct Links Bar */}
        <div className="solin-mono flex flex-wrap items-center justify-between gap-6 pb-10 border-b border-[var(--rule)]">
          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm uppercase tracking-[0.12em]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[var(--ink)] hover:text-[#FF521B] transition-colors"
            >
              View Source Code ↗
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#FF521B] hover:opacity-80 transition-opacity"
              >
                Live Demo ↗
              </a>
            )}
          </div>

          <Link
            to={backTarget}
            className="underline underline-offset-4 text-xs sm:text-sm uppercase tracking-[0.12em] text-[var(--ink)] hover:text-[#FF521B] transition-colors"
          >
            {backLabel}
          </Link>
        </div>

        {/* Solin-inspired Prev / Next Pager */}
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-baseline"
        >
          <div>
            {prevProject && (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group inline-block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF521B]"
              >
                <span className="solin-mono block text-[11px] uppercase tracking-[0.14em] text-[#FF521B]">
                  ← Prev:
                </span>
                <span className="mt-1.5 block solin-title text-2xl sm:text-4xl text-[var(--ink)] transition-transform duration-300 group-hover:-translate-x-1.5">
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>

          <div className="sm:text-right">
            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group inline-block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF521B]"
              >
                <span className="solin-mono block text-[11px] uppercase tracking-[0.14em] text-[#FF521B]">
                  Next →
                </span>
                <span className="mt-1.5 block solin-title text-2xl sm:text-4xl text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-1.5">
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
