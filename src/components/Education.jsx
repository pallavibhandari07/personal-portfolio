import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION_TIMELINE } from "../data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 border-t border-[#DED7CC] bg-[#EEE8DD]/45"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          italicAccent="journey."
          subtitle="Structured computer science education anchored in AI/ML, core engineering fundamentals, and continuous project work."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-[#DED7CC] space-y-7 max-w-3xl">
          {EDUCATION_TIMELINE.map((edu, idx) => (
            <motion.div
              key={edu.level}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] sm:-left-[39px] top-7 w-3.5 h-3.5 rounded-full border-2 ${
                  edu.current
                    ? "bg-[#B77B63] border-[#F8F5EF] ring-4 ring-[#B77B63]/20"
                    : "bg-[#EEE8DD] border-[#81776D]"
                }`}
              />

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="editorial-card editorial-hover rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B77B63]">
                    <GraduationCap className="w-4 h-4" />
                    {edu.level}
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-[#81776D]">
                      {edu.period}
                    </span>
                    {edu.current && (
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-medium bg-[#B77B63]/12 text-[#8E5740] border border-[#B77B63]/30">
                        {edu.status}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-[1.35rem] font-medium text-[#302820]">
                  {edu.title}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#302820]/90">
                  {edu.institution}
                </p>

                {edu.university && (
                  <p className="mt-1 text-xs text-[#81776D]">
                    <span className="font-medium text-[#302820]/80">
                      University:
                    </span>{" "}
                    {edu.university}
                  </p>
                )}

                <p className="mt-3 text-sm text-[#81776D] leading-relaxed">
                  {edu.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
