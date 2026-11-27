import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  staggerChild,
  staggerContainer,
} from "../utils/motion";

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  sparkles: Sparkles,
  cpu: Cpu,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-[#DED7CC] bg-[#EEE8DD]/45"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Disciplines &"
          italicAccent="craft."
          subtitle="Core languages, web frameworks, Generative AI tools, and engineering practices backed by coursework and projects."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SKILL_CATEGORIES.map((category, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const Icon = ICON_MAP[category.iconKey] || Code2;
            const spanWide =
              category.title === "AI / Generative AI"
                ? "md:col-span-2 lg:col-span-1"
                : "";

            return (
              <motion.div
                key={category.title}
                variants={staggerChild}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className={`group editorial-card editorial-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${spanWide}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#DED7CC]">
                    <div className="flex items-center gap-3">
                      <motion.span
                        initial={{ scale: 0.85, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.04,
                          ease: EDITORIAL_EASE,
                        }}
                        className="w-9 h-9 rounded-full bg-[#EEE8DD] border border-[#DED7CC] flex items-center justify-center text-[#B77B63] group-hover:border-[#B77B63] group-hover:scale-105 transition-all duration-250"
                      >
                        <Icon className="w-4 h-4" />
                      </motion.span>
                      <h3 className="font-display text-xl font-medium text-[#302820]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-display italic text-sm text-[#B77B63]">
                      {indexLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-medium bg-[#F8F5EF] text-[#302820] border border-[#DED7CC] hover:border-[#B77B63] hover:-translate-y-0.5 transition-all duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
