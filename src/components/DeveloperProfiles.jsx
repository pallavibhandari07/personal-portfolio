import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DEVELOPER_PROFILES } from "../data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  staggerChild,
  staggerContainer,
} from "../utils/motion";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./Icons";

const PROFILE_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: LeetCodeIcon,
};

export function DeveloperProfiles() {
  return (
    <section className="py-20 sm:py-28 border-t border-[#DED7CC] bg-[#EEE8DD]/45">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Developer Profiles"
          title="Across the"
          italicAccent="engineering web."
          subtitle="Where I host my code, practice algorithms, and connect with engineers and recruiters."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {DEVELOPER_PROFILES.map((profile) => {
            const Icon = PROFILE_ICONS[profile.iconKey] || GitHubIcon;

            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={staggerChild}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="group editorial-card editorial-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-full bg-[#EEE8DD] border border-[#DED7CC] flex items-center justify-center text-[#302820] group-hover:border-[#B77B63] group-hover:scale-105 transition-all duration-250">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#81776D] group-hover:text-[#B77B63] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>

                  <h3 className="font-display text-xl font-medium text-[#302820]">
                    {profile.name}
                  </h3>
                  <p className="font-mono text-xs text-[#B77B63] mt-1">
                    {profile.handle}
                  </p>
                  <p className="mt-3 text-sm text-[#81776D] leading-relaxed">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DED7CC] text-xs font-semibold uppercase tracking-[0.14em] text-[#302820] group-hover:text-[#B77B63] transition-colors">
                  {profile.cta} →
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
