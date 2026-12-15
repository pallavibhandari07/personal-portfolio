import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../../utils/motion";
import { ProjectTechStack } from "./ProjectTechStack";

export function ProjectFeatures({ project }) {
  return (
    <section
      className="px-[var(--solin-gutter)] py-20 sm:py-28 bg-[#EAEAE6] text-[#121213] border-t border-black/15"
      style={{
        "--bg": "#EAEAE6",
        "--surface": "#DFDFDA",
        "--surface-hover": "#E2E2DC",
        "--ink": "#121213",
        "--mu": "#55555B",
        "--lt": "#7A7A82",
        "--rule": "rgba(18,18,19,0.14)",
      }}
    >
      <div className="max-w-[1400px] mx-auto space-y-20">
        {/* Key Features */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-10 border-b border-[var(--rule)]">
            <h2 className="solin-mono text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[#FF521B]">
              Key Features
            </h2>
            <span className="solin-mono text-xs uppercase tracking-[0.12em] text-[var(--mu)]">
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
                <span className="solin-mono text-[11px] text-[#FF521B]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 solin-lead text-xl sm:text-2xl text-[var(--ink)]">
                  {feat.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--mu)]">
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
