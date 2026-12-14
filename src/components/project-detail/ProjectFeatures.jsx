import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../../utils/motion";
import { ProjectTechStack } from "./ProjectTechStack";

export function ProjectFeatures({ project }) {
  return (
    <section className="room-paper px-[var(--pad)] py-20 sm:py-28 border-t border-[var(--rule)]">
      <div className="max-w-[1400px] mx-auto space-y-20">
        {/* Key Features */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-10 border-b border-[var(--rule)]">
            <h2 className="text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.16em] text-[var(--mu)]">
              Key Features
            </h2>
            <span className="font-serif italic text-lg text-[var(--mu)]">
              Core implementation capabilities
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--rule)]">
            {project.features.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: EDITORIAL_EASE,
                }}
                className="border-r border-b border-[var(--rule)] p-6 sm:p-8 bg-[var(--bg)] hover:bg-[var(--surface-hover)] transition-colors"
              >
                <span className="text-[11px] text-[var(--lt)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[var(--ink)]">
                  {feat.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[var(--mu)]">
                  {feat.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technologies Used */}
        <ProjectTechStack techDetails={project.techDetails} />
      </div>
    </section>
  );
}
