import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { EDITORIAL_EASE } from "../../utils/motion";
import { ProjectPreview } from "../ProjectPreview";
import { SolinRollTitle } from "../SolinRollTitle";

export function ProjectHero({ project, index, total }) {
  const indexLabel = String(index + 1).padStart(2, "0");
  const totalLabel = String(total).padStart(2, "0");
  const targetUrl = project.liveUrl || project.githubUrl;
  const displayUrl = (project.liveUrl || project.githubUrl).replace(/^https?:\/\//, "");

  return (
    <section
      className="px-[var(--solin-gutter)] pt-12 pb-20 sm:pt-20 sm:pb-28 bg-[#0C0C0D] text-[#F3F3F0]"
      style={{
        "--bg": "#0C0C0D",
        "--surface": "#141416",
        "--ink": "#F3F3F0",
        "--mu": "#9E9EA6",
        "--lt": "#72727A",
        "--rule": "rgba(255,255,255,0.12)",
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0.92, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
          className="solin-mono flex flex-wrap items-center justify-between gap-3 pb-5 mb-10 border-b border-[var(--rule)] text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[var(--mu)]"
        >
          <span>
            <span className="text-[#FF521B] mr-2">●</span>
            Stage · {indexLabel} / {totalLabel}
          </span>
          <span>{project.category}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0.95, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="solin-title text-[clamp(2.8rem,6.6vw,6.4rem)] text-[var(--ink)] max-w-5xl"
        >
          <SolinRollTitle text={project.title} mode="css" />
        </motion.h1>

        <motion.div
          initial={{ opacity: 0.92, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: EDITORIAL_EASE }}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
        >
          <p className="lg:col-span-7 solin-lead text-xl sm:text-2xl text-[var(--ink)]/90">
            {project.description}
          </p>
          <div className="lg:col-span-5 lg:text-right flex flex-wrap lg:justify-end gap-2 solin-mono text-[11px] uppercase tracking-[0.1em] text-[var(--mu)]">
            {project.techStack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                <span>{tech}</span>
                {idx < project.techStack.length - 1 && <span aria-hidden="true">·</span>}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Browser-Framed Hero Showcase (constrained editorial width matching siman.li .d--onblack) */}
        <motion.figure
          initial={{ opacity: 0.94, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
          className="mt-14 sm:mt-16 m-0 max-w-[780px] mx-auto"
        >
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} external link`}
            className="group block rounded-[4px] overflow-hidden border border-[var(--ink)]/20 bg-[#22201B] shadow-[0_32px_70px_-28px_rgba(0,0,0,0.75)] hover:border-[var(--ink)]/40 transition-all duration-300"
          >
            {/* Browser Bar */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center h-11 px-4 border-b border-[var(--rule)] bg-[#1B1A15]">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink)]/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink)]/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--ink)]/20" />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#161511] border border-[var(--rule)] text-[11px] text-[var(--mu)] max-w-[240px] sm:max-w-[420px] truncate">
                <Lock className="w-3 h-3 shrink-0 text-[var(--lt)]" />
                <span className="truncate">{displayUrl}</span>
                <span className="text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </div>

              <div className="text-right text-[10px] uppercase tracking-[0.14em] text-[var(--lt)] hidden sm:block">
                {project.liveUrl ? "Live Demo" : "GitHub Repo"}
              </div>
            </div>

            {/* Large Hero Visual */}
            <div className="relative bg-[#11100C]">
              <ProjectPreview project={project} />
            </div>
          </a>
        </motion.figure>
      </div>
    </section>
  );
}
