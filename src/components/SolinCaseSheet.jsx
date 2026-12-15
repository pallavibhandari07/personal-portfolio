import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectVisualBlock } from "./project-detail/ProjectVisualBlock";
import { SolinRollTitle } from "./SolinRollTitle";

export function SolinCaseSheet({ project, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="solin-case-title"
          className="solin-case fixed inset-0 z-[80] flex justify-end"
        >
          {/* Dim Backdrop */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            aria-label="Close project case drawer"
            className="absolute inset-0 bg-black/65 cursor-zoom-out"
          />

          {/* Slide-Over Architectural Sheet matching andreysol.in .caseSheet */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-10 w-[min(860px,100vw)] md:w-[min(860px,78vw)] lg:w-[min(860px,62vw)] h-full bg-[#111113] text-[#F3F3F0] border-l border-white/15 flex flex-col shadow-[-30px_0_80px_rgba(0,0,0,0.6)]"
          >
            {/* Sticky Sheet Header Bar (.caseBar) */}
            <div className="solin-mono flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-white/12 text-[12px] tracking-[0.04em]">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-[#A2A2A8] hover:text-[#FF521B] transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Close [Esc]</span>
              </button>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-[#F3F3F0] hover:text-[#FF521B] transition-colors"
                >
                  <span>Full Case Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#A2A2A8] hover:text-[#FF521B] transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#FF521B] hover:underline underline-offset-4"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-9 py-7 sm:py-10 space-y-8">
              <div>
                <p className="solin-mono text-[11px] uppercase tracking-[0.16em] text-[#FF521B] mb-2">
                  {project.category}
                </p>
                <h3
                  id="solin-case-title"
                  className="solin-title text-[clamp(2.25rem,4.5vw,4.25rem)] text-[#F3F3F0]"
                >
                  <SolinRollTitle text={project.title} mode="css" />
                </h3>
              </div>

              {/* Metadata Grid (.caseFacts) */}
              <dl className="solin-mono grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-white/12 text-[12px]">
                <div>
                  <dt className="text-white/50 uppercase tracking-[0.12em] text-[10.5px] mb-1">
                    Role &amp; Status
                  </dt>
                  <dd className="m-0 text-[#F3F3F0]">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-white/50 uppercase tracking-[0.12em] text-[10.5px] mb-1">
                    Category
                  </dt>
                  <dd className="m-0 text-[#F3F3F0]">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-white/50 uppercase tracking-[0.12em] text-[10.5px] mb-1">
                    Technologies
                  </dt>
                  <dd className="m-0 text-[#A2A2A8]">
                    {project.techStack.join(" · ")}
                  </dd>
                </div>
              </dl>

              {/* Editorial Story Overview */}
              <div className="space-y-4 max-w-[60ch]">
                <p className="solin-lead text-[19px] sm:text-[22px] text-[#F3F3F0]">
                  {project.description}
                </p>
                <p className="text-[15px] leading-[1.6] text-[#B8B8C0]">
                  {project.overview.whatItIs} {project.overview.problemSolved}
                </p>
                <p className="text-[15px] leading-[1.6] text-[#9A9AA2]">
                  {project.overview.howItWorks}
                </p>
              </div>

              {/* Implementation & Key Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/12">
                <div>
                  <h4 className="solin-mono text-[11px] uppercase tracking-[0.14em] text-[#FF521B] mb-3">
                    Implementation Highlights
                  </h4>
                  <ul className="space-y-2 text-[13.5px] leading-[1.5] text-[#D4D4DA]">
                    {project.whatIDid.map((line, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-white/40">—</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="solin-mono text-[11px] uppercase tracking-[0.14em] text-white/60 mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-3 text-[13.5px] leading-[1.5]">
                    {project.features.map((feat) => (
                      <li key={feat.title}>
                        <span className="font-semibold text-[#F3F3F0] block">
                          {feat.title}
                        </span>
                        <span className="text-[#9A9AA2]">{feat.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Dotted Blueprint Showcase Stages (.caseStage) */}
              <div className="space-y-6 pt-4">
                <p className="solin-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
                  Visual Stage Captures &amp; Diagrams
                </p>
                {project.galleryBlocks.map((block, idx) => (
                  <motion.div
                    key={idx}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="room-ink solin-stage-dotgrid rounded-[6px] p-4 sm:p-6 border border-white/10 bg-[#0B0B0D]"
                    style={{ "--stage-dot": "rgba(255,255,255,0.16)" }}
                  >
                    {block.layout === "pair" ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {block.items.map((item, subIdx) => (
                          <ProjectVisualBlock
                            key={subIdx}
                            block={item}
                            projectTitle={project.title}
                          />
                        ))}
                      </div>
                    ) : (
                      <ProjectVisualBlock
                        block={block}
                        projectTitle={project.title}
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
