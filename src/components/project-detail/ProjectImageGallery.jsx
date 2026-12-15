import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../../utils/motion";
import { ProjectVisualBlock } from "./ProjectVisualBlock";

function GalleryStageFrame({ className, style, children }) {
  const frameRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -14]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.975, 1, 0.985]);

  return (
    <motion.div
      ref={frameRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      style={prefersReducedMotion ? style : { ...style, y, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ProjectImageGallery({ project }) {
  return (
    <section
      className="px-[var(--solin-gutter)] py-20 sm:py-28 bg-[#0C0C0D] text-[#F3F3F0] border-t border-white/12"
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
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[var(--rule)]">
          <p className="solin-mono text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[var(--mu)]">
            Visual Showcase &amp; Architecture
          </p>
          <span className="solin-mono text-xs uppercase tracking-[0.12em] text-[#FF521B]">
            {project.image
              ? "Application screenshots"
              : "Interface & system blocks"}
          </span>
        </div>

        <div className="max-w-[1060px] mx-auto space-y-12 sm:space-y-16">
          {project.galleryBlocks.map((block, idx) => {
            if (block.layout === "pair") {
              return (
                <GalleryStageFrame
                  key={idx}
                  className="solin-stage-dotgrid rounded-[6px] p-5 sm:p-7 border border-white/10 bg-[#101013] grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-start"
                  style={{ "--stage-dot": "rgba(255,255,255,0.16)" }}
                >
                  {block.items.map((item, subIdx) => (
                    <ProjectVisualBlock
                      key={subIdx}
                      block={item}
                      projectTitle={project.title}
                    />
                  ))}
                </GalleryStageFrame>
              );
            }

            return (
              <GalleryStageFrame
                key={idx}
                className="solin-stage-dotgrid rounded-[6px] p-5 sm:p-8 border border-white/10 bg-[#101013] max-w-[820px] mx-auto"
                style={{ "--stage-dot": "rgba(255,255,255,0.16)" }}
              >
                <ProjectVisualBlock
                  block={block}
                  projectTitle={project.title}
                />
              </GalleryStageFrame>
            );
          })}
        </div>
      </div>
    </section>
  );
}
