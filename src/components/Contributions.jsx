import { motion } from "framer-motion";
import { CONTRIBUTIONS, SOCIAL_LINKS } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";

export function Contributions() {
  const merged = CONTRIBUTIONS.filter((c) => c.status === "Merged");
  const open = CONTRIBUTIONS.filter((c) => c.status === "Open");

  const groups = [
    { label: "Merged Pull Requests", status: "Merged", rows: merged },
    { label: "Open Pull Requests", status: "Open", rows: open },
  ];

  return (
    <section
      id="contributions"
      className="room-ink px-[var(--pad)] py-20 sm:py-24 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[#2E2C29]">
          <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[#A39E92]">
            IV. Open-source &amp; collaborative contributions
          </p>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="lk-wave text-xs uppercase tracking-[0.14em] text-[#EFEADF]"
          >
            @pallavibhandari07 ↗
          </a>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="font-serif text-[clamp(1.65rem,2.6vw,2.75rem)] leading-[1.3] text-[#EFEADF] max-w-3xl mb-14"
        >
          Verified pull requests across open-source projects and collaborative
          repositories—clearly distinguishing{" "}
          <em className="italic text-[#A39E92]">merged contributions</em> from{" "}
          <em className="italic text-[#A39E92]">open submissions</em>.
        </motion.p>

        <div className="divide-y divide-[#2E2C29] border-t border-b border-[#2E2C29]">
          {groups.map((group) => (
            <div
              key={group.label}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-10 items-start"
            >
              <div>
                <h3 className="text-xs uppercase tracking-[0.16em] text-[#A39E92]">
                  {group.label}
                </h3>
                <p className="mt-2 font-serif italic text-sm text-[#7A756B]">
                  {group.status === "Merged"
                    ? "Accepted and merged into upstream repositories"
                    : "Currently open and awaiting maintainer review"}
                </p>
              </div>

              <div className="min-w-0 divide-y divide-[#2E2C29]">
                {group.rows.map((entry, idx) => (
                  <motion.div
                    key={`${entry.repo}-${entry.status}`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.05,
                      ease: EDITORIAL_EASE,
                    }}
                    className="py-5 first:pt-0 last:pb-0 min-w-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3">
                      <div className="min-w-0">
                        <span className="font-serif text-xl sm:text-2xl text-[#EFEADF] break-words">
                          {entry.repo}
                        </span>
                        <span className="block sm:inline sm:ml-3 text-xs text-[#A39E92] mt-0.5 sm:mt-0">
                          {entry.role}
                        </span>
                      </div>

                      <span
                        className={`text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 border ${
                          entry.status === "Merged"
                            ? "border-[#EFEADF]/60 text-[#EFEADF]"
                            : "border-[#7A756B]/60 text-[#A39E92]"
                        }`}
                      >
                        {entry.status}
                      </span>
                    </div>

                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#A39E92] max-w-3xl">
                      {entry.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.1em]">
                      {entry.items.map((pr) => (
                        <a
                          key={pr.url}
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lk-wave text-[#EFEADF]/85 hover:text-[#EFEADF]"
                        >
                          {pr.label} ↗
                        </a>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
