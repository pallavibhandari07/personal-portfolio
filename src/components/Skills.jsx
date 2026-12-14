import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";

export function Skills() {
  return (
    <section
      id="skills"
      className="room-paper px-[var(--pad)] py-20 sm:py-24 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[var(--rule)]">
          <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[var(--mu)]">
            III. Technical skills
          </p>
          <span className="font-serif italic text-lg text-[var(--mu)]">
            Languages, web systems, AI pipelines &amp; core fundamentals
          </span>
        </div>

        {/* Siman.li .facts Tabular Index Layout */}
        <dl className="divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.55,
                delay: idx * 0.04,
                ease: EDITORIAL_EASE,
              }}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-3 md:gap-10 items-baseline"
            >
              <dt className="text-xs uppercase tracking-[0.16em] text-[var(--mu)]">
                {category.title}
              </dt>
              <dd className="m-0">
                <ul className="flex flex-wrap items-center gap-y-2 text-[15px] sm:text-base font-serif">
                  {category.items.map((skill, sIdx) => (
                    <li
                      key={skill}
                      className="inline-flex items-center text-[var(--ink)] hover:opacity-75 transition-opacity"
                    >
                      <span>{skill}</span>
                      {sIdx < category.items.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-3.5 text-[var(--lt)]"
                        >
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
