import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PROJECT_CATEGORIES, PROJECTS, SOCIAL_LINKS } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";
import { ProjectCard } from "./ProjectCard";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCategorySection({ config, showGithubFooter = false }) {
  // Default AI section to Index view with controlled hover previews; Web to staggered editorial Images
  const [viewMode, setViewMode] = useState(config.id === "ai" ? "txt" : "img");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const items = PROJECTS.filter((p) => p.category === config.categoryKey);
  const leftCol = items.filter((_, i) => i % 2 === 0);
  const rightCol = items.filter((_, i) => i % 2 === 1);

  return (
    <section
      id={config.id}
      aria-label={config.eyebrow}
      className={`${config.room} px-[var(--pad)] py-20 sm:py-28`}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Head (matches siman.li .works-head) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 border-b border-[var(--rule)]">
          <h2 className="font-mono text-[12px] sm:text-[13px] font-normal uppercase tracking-[0.16em] text-[var(--mu)]">
            {config.eyebrow}
          </h2>

          {/* Siman.li-inspired Index / Images View Switch */}
          <div
            role="group"
            aria-label={`${config.eyebrow} view mode`}
            className="inline-flex items-center gap-2 text-[13px] text-[var(--mu)]"
          >
            <button
              type="button"
              aria-pressed={viewMode === "txt"}
              onClick={() => setViewMode("txt")}
              className={`inline-flex items-center gap-1.5 transition-all hover:-translate-y-px ${
                viewMode === "txt"
                  ? "text-[var(--ink)]"
                  : "text-[var(--lt)] hover:text-[var(--ink)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-2.5 h-2.5 rounded-full border border-current ${
                  viewMode === "txt" ? "bg-current" : ""
                }`}
              />
              Index
            </button>
            <span aria-hidden="true" className="text-[var(--lt)]">
              /
            </span>
            <button
              type="button"
              aria-pressed={viewMode === "img"}
              onClick={() => setViewMode("img")}
              className={`inline-flex items-center gap-1.5 transition-all hover:-translate-y-px ${
                viewMode === "img"
                  ? "text-[var(--ink)]"
                  : "text-[var(--lt)] hover:text-[var(--ink)]"
              }`}
            >
              Images
              <span
                aria-hidden="true"
                className={`w-2.5 h-2.5 border border-current ${
                  viewMode === "img" ? "bg-current" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right-Aligned Editorial Lead Statement (matches siman.li .about--r) */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="font-serif text-[clamp(1.75rem,2.9vw,3rem)] leading-[1.3] text-[var(--ink)] max-w-[920px] ml-auto md:text-right mb-16 sm:mb-24"
        >
          {config.leadBeforeItalic}{" "}
          <em className="italic">{config.leadItalic1}</em>{" "}
          {config.leadMiddle}{" "}
          <em className="italic">{config.leadItalic2}</em>{" "}
          {config.leadAfter}
        </motion.p>

        {/* Dual View Content */}
        <AnimatePresence mode="wait">
          {viewMode === "img" ? (
            <motion.div
              key={`img-${config.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-12 lg:gap-16 items-start"
            >
              <div className="space-y-16 sm:space-y-24">
                {leftCol.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i * 2}
                  />
                ))}
              </div>

              <div className="space-y-16 sm:space-y-24 md:pt-28">
                {rightCol.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i * 2 + 1}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`txt-${config.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="relative border-b border-[var(--rule)]"
            >
              {items.map((project, idx) => {
                const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;
                const isHovered = hoveredIndex === idx;

                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`relative border-t border-[var(--rule)] py-7 sm:py-9 transition-opacity duration-500 ${
                      isDimmed ? "opacity-35" : "opacity-100"
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 md:gap-8">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]"
                      >
                        <h3
                          className={`font-serif text-[clamp(1.9rem,3.6vw,3.75rem)] leading-[1.06] tracking-[-0.02em] text-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isHovered ? "translate-x-2.5 italic" : ""
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-[13px] text-[var(--mu)] max-w-2xl leading-relaxed">
                          {project.description}
                        </p>
                        <p className="mt-2 text-[11px] text-[var(--lt)]">
                          {project.techStack.join(" · ")}
                        </p>
                      </Link>

                      <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.14em] shrink-0">
                        <span className="hidden sm:inline text-[var(--lt)]">
                          / {project.category}
                        </span>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="lk-wave text-[var(--ink)]"
                        >
                          Open →
                        </Link>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lk-wave text-[var(--mu)] hover:text-[var(--ink)]"
                        >
                          GitHub ↗
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lk-wave text-[var(--mu)] hover:text-[var(--ink)]"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Refined Floating Framed Hover Preview matching siman.li .ixp */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.96 }}
                          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                          className="hidden lg:block pointer-events-none absolute right-[27%] xl:right-[28%] top-1/2 -translate-y-1/2 z-20 w-[280px] xl:w-[320px]"
                        >
                          <span className="scroll-rod" aria-hidden="true" />
                          <div className="ixp-frame">
                            <ProjectPreview project={project} compact />
                          </div>
                          <span className="scroll-rod" aria-hidden="true" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* View All Projects CTA on second category transition */}
        {showGithubFooter && (
          <div className="mt-20 pt-8 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.16em] text-[var(--lt)]">
              Full source code &amp; documentation on GitHub
            </span>
            <a
              href={`${SOCIAL_LINKS.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="lk-wave text-sm uppercase tracking-[0.14em] text-[var(--ink)]"
            >
              View All Projects on GitHub ↗
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <div id="projects">
      <ProjectCategorySection config={PROJECT_CATEGORIES.web} />
      <ProjectCategorySection config={PROJECT_CATEGORIES.ai} showGithubFooter />
    </div>
  );
}
