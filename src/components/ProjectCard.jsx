import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCard({ project, index, featured = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.08,
        ease: EDITORIAL_EASE,
      }}
      className="group transition-opacity duration-500"
    >
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`Open ${project.title} case study`}
        className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]"
      >
        <div className="max-w-[90%] sm:max-w-[540px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.988]">
          <ProjectPreview project={project} featured={featured} />
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-2xl sm:text-[1.85rem] text-[var(--ink)] transition-all duration-300 group-hover:italic group-hover:translate-x-1.5">
              {project.title}
            </h3>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--mu)]">
              / {project.category}
            </span>
          </div>

          <p className="mt-2.5 text-[13px] sm:text-sm leading-[1.7] text-[var(--mu)] max-w-3xl">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-[var(--lt)]">
            {project.techStack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-3">
                <span>{tech}</span>
                {idx < project.techStack.length - 1 && (
                  <span aria-hidden="true">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Secondary External & Case Study Actions */}
      <div className="mt-5 pt-4 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.14em]">
        <div className="flex flex-wrap items-center gap-6">
          <Link
            to={`/projects/${project.slug}`}
            className="lk-wave text-[var(--ink)]"
          >
            Case Study →
          </Link>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lk-wave text-[var(--mu)] hover:text-[var(--ink)] transition-colors"
          >
            GitHub ↗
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

        <span className="text-[10px] tracking-[0.16em] text-[var(--lt)] hidden sm:inline">
          {project.status}
        </span>
      </div>
    </motion.article>
  );
}
