import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DEVELOPER_PROFILES } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./Icons";

const PROFILE_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: LeetCodeIcon,
};

export function DeveloperProfiles() {
  return (
    <section className="room-paper px-[var(--pad)] py-20 sm:py-24 border-t border-[var(--rule)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[var(--rule)]">
          <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[var(--mu)]">
            VII. Developer profiles
          </p>
          <span className="font-serif italic text-lg text-[var(--mu)]">
            Code, problem solving &amp; network
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--rule)]">
          {DEVELOPER_PROFILES.map((profile, idx) => {
            const Icon = PROFILE_ICONS[profile.iconKey] || GitHubIcon;

            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group border-r border-b border-[var(--rule)] p-6 sm:p-8 flex flex-col justify-between bg-[var(--bg)] hover:bg-[var(--surface-hover)] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <Icon className="w-5 h-5 text-[var(--mu)] group-hover:text-[var(--ink)] transition-colors" />
                    <ArrowUpRight className="w-4 h-4 text-[var(--lt)] group-hover:text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[var(--ink)] group-hover:italic transition-all">
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--lt)]">{profile.handle}</p>
                  <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[var(--mu)]">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[var(--rule)] text-xs uppercase tracking-[0.14em] text-[var(--ink)]">
                  {profile.cta} →
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
