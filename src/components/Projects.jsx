import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";
import { FEATURED_PROJECTS, SOCIAL_LINKS } from "../data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";
import { GitHubIcon } from "./Icons";
import { ProjectPreview } from "./ProjectPreview";

const CATEGORIES = ["All", "AI / RAG", "Full-Stack", "Frontend", "Backend"];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-[#DED7CC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl [&>div]:mb-0">
            <SectionHeader
              eyebrow="Selected Work"
              title="Projects built"
              italicAccent="with intention."
              subtitle="Verified repositories spanning Generative AI (RAG), full-stack web systems, REST APIs, and responsive frontend engineering."
            />
          </div>

          {/* Editorial Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63] ${
                    active
                      ? "text-[#F8F5EF]"
                      : "bg-[#FAF7F2] text-[#81776D] border border-[#DED7CC] hover:text-[#302820] hover:border-[#B77B63]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#302820] -z-10"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Asymmetric Editorial Project Showcase */}
        <motion.div layout className="space-y-12 sm:space-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const projectNumber = String(idx + 1).padStart(2, "0");
              const isEven = idx % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  viewport={VIEWPORT_CONFIG}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: EDITORIAL_EASE,
                  }}
                  className="group editorial-card editorial-hover rounded-3xl p-5 sm:p-7 lg:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                    {/* Visual Preview — Dominant Column */}
                    <div
                      className={`lg:col-span-7 min-w-0 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <ProjectPreview project={project} />
                    </div>

                    {/* Narrative & Links Column */}
                    <div
                      className={`lg:col-span-5 min-w-0 flex flex-col justify-between ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-3 mb-4 pb-3 border-b border-[#DED7CC]">
                          <span className="font-display italic text-3xl text-[#B77B63] leading-none">
                            {projectNumber}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.2em] text-[#81776D] font-medium">
                            {project.category}
                          </span>
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#81776D] bg-[#EEE8DD]/80 border border-[#DED7CC] px-3 py-1 rounded-full mb-3">
                          <GitBranch className="w-3 h-3 text-[#B77B63]" />
                          <span>{project.roleLabel}</span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium text-[#302820] leading-snug group-hover:text-[#B77B63] transition-colors duration-250">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-[15px] text-[#81776D] leading-relaxed">
                          {project.description}
                        </p>

                        {/* Technology Labels */}
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F8F5EF] text-[#302820] border border-[#DED7CC] group-hover:border-[#DED7CC]/90 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-7 pt-5 border-t border-[#DED7CC] flex flex-wrap items-center gap-3">
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -1.5 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#302820] hover:bg-[#B77B63] text-[#F8F5EF] text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          View on GitHub
                        </motion.a>

                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -1.5 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#EEE8DD] hover:bg-[#E5DDD0] border border-[#DED7CC] hover:border-[#B77B63] text-xs font-medium text-[#302820] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-[#B77B63]" />
                            Live Demo
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects CTA */}
        <div className="mt-14 flex justify-center">
          <motion.a
            href={`${SOCIAL_LINKS.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF7F2] hover:bg-[#EEE8DD] border border-[#DED7CC] hover:border-[#B77B63] text-sm font-medium text-[#302820] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
          >
            <GitHubIcon className="w-4 h-4 text-[#B77B63]" />
            View All Projects on GitHub
            <ArrowUpRight className="w-4 h-4 text-[#81776D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
