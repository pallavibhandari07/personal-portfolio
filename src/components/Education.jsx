import { motion } from "framer-motion";
import { EDUCATION_TIMELINE } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";

export function Education() {
  return (
    <section
      id="education"
      className="room-paper px-[var(--pad)] py-20 sm:py-24 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[var(--rule)]">
          <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[var(--mu)]">
            V. Education
          </p>
          <span className="font-serif italic text-lg text-[var(--mu)]">
            Academic background
          </span>
        </div>

        <div className="divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
          {EDUCATION_TIMELINE.map((edu, idx) => (
            <motion.div
              key={edu.level}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-[260px_1fr_auto] gap-3 md:gap-10 items-baseline"
            >
              <div className="text-xs uppercase tracking-[0.16em] text-[var(--mu)]">
                <span>{edu.level}</span>
                {edu.status && (
                  <span className="block mt-1 text-[11px] text-[var(--lt)]">
                    {edu.status}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="font-serif text-xl sm:text-2xl text-[var(--ink)]">
                  {edu.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink)]">
                  {edu.institution}
                </p>
                {edu.university && (
                  <p className="mt-0.5 text-xs text-[var(--mu)]">
                    University: {edu.university}
                  </p>
                )}
                <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[var(--mu)] max-w-2xl">
                  {edu.description}
                </p>
              </div>

              <div className="text-xs uppercase tracking-[0.14em] text-[var(--mu)] md:text-right">
                {edu.period}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
