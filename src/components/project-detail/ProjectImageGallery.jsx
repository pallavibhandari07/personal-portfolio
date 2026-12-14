import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../../utils/motion";
import { ProjectVisualBlock } from "./ProjectVisualBlock";

export function ProjectImageGallery({ project }) {
  return (
    <section className="room-ink px-[var(--pad)] py-20 sm:py-28 border-t border-[var(--rule)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[var(--rule)]">
          <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[var(--mu)]">
            Visual Showcase &amp; Architecture
          </p>
          <span className="font-serif italic text-lg text-[var(--mu)]">
            {project.image
              ? "Application screenshots"
              : "Interface & system blocks"}
          </span>
        </div>

        <div className="max-w-[1060px] mx-auto space-y-12 sm:space-y-16">
          {project.galleryBlocks.map((block, idx) => {
            if (block.layout === "pair") {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-start"
                >
                  {block.items.map((item, subIdx) => (
                    <ProjectVisualBlock
                      key={subIdx}
                      block={item}
                      projectTitle={project.title}
                    />
                  ))}
                </motion.div>
              );
            }

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="max-w-[760px] mx-auto"
              >
                <ProjectVisualBlock
                  block={block}
                  projectTitle={project.title}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
