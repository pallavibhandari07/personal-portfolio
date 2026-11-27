import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "../data/portfolioData";
import { EDITORIAL_EASE } from "../utils/motion";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./Icons";

/**
 * Modular initials-based editorial monogram plate.
 * Replace the inner monogram block with an <img src="..." alt={PERSONAL_INFO.name} />
 * whenever a portrait photograph is ready.
 */
function AvatarMonogram() {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
      className="relative mx-auto w-full max-w-[360px]"
    >
      <div className="editorial-card-beige rounded-[1.5rem] p-5 sm:p-6 shadow-[0_24px_50px_-32px_rgba(48,40,32,0.22)]">
        <div className="rounded-[1.125rem] bg-[#F8F5EF] border border-[#DED7CC] p-6 sm:p-7 flex flex-col justify-between min-h-[350px]">
          {/* Top Plate Metadata */}
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#81776D] pb-4 border-b border-[#DED7CC]">
            <span>Developer Monogram</span>
            <span className="font-mono text-[#B77B63]">No. 01</span>
          </div>

          {/* Center PB Monogram Visual (easily swappable for a portrait photo) */}
          <div className="my-7 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative w-36 h-36 rounded-full border border-[#DED7CC] bg-[#FAF7F2] flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="absolute inset-2.5 rounded-full border border-dashed border-[#B77B63]/45"
              />
              <span className="font-display text-5xl font-medium tracking-tight text-[#302820] select-none">
                P<em className="italic font-normal text-[#B77B63]">B</em>
              </span>
            </motion.div>
          </div>

          {/* Bottom Academic Specification */}
          <div className="pt-4 border-t border-[#DED7CC] space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="uppercase tracking-[0.16em] text-[#81776D]">
                Degree
              </span>
              <span className="font-medium text-[#302820] text-right">
                {PERSONAL_INFO.shortDegree}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="uppercase tracking-[0.16em] text-[#81776D]">
                Institution
              </span>
              <span className="font-medium text-[#302820] text-right">
                {PERSONAL_INFO.college}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="uppercase tracking-[0.16em] text-[#81776D]">
                University
              </span>
              <span className="font-medium text-[#302820] text-right">
                {PERSONAL_INFO.shortUniversity}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="uppercase tracking-[0.16em] text-[#81776D]">
                Expected
              </span>
              <span className="font-mono text-[#B77B63]">
                {PERSONAL_INFO.expectedGraduation}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const socials = [
    { name: "GitHub", href: SOCIAL_LINKS.github, icon: GitHubIcon },
    { name: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: LinkedInIcon },
    { name: "LeetCode", href: SOCIAL_LINKS.leetcode, icon: LeetCodeIcon },
  ];

  return (
    <section
      id="home"
      className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden"
    >
      {/* Subtle Ambient Editorial Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.04, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#EEE8DD] blur-3xl"
        />
        <motion.div
          animate={{ opacity: [0.18, 0.3, 0.18], scale: [1, 1.05, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 -left-24 w-[24rem] h-[24rem] rounded-full bg-[#B77B63]/10 blur-3xl"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top Editorial Masthead Rule */}
        <motion.div
          initial={{ opacity: 0.92, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-10 sm:mb-12 border-b border-[#DED7CC] text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#81776D]"
        >
          <span>
            {PERSONAL_INFO.year} · {PERSONAL_INFO.college}
          </span>
          <span className="text-[#B77B63] font-medium">
            {PERSONAL_INFO.degree}
          </span>
        </motion.div>

        {/* Oversized Editorial Headline & Staggered Tagline */}
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.03, ease: EDITORIAL_EASE }}
            className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.5rem] font-medium tracking-tight text-[#302820] leading-[1.06]"
          >
            Hello, I&apos;m Pallavi.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.07, ease: EDITORIAL_EASE }}
            className="mt-3 sm:mt-4 font-display italic text-[1.65rem] sm:text-[2.15rem] lg:text-[2.65rem] font-normal text-[#B77B63] leading-[1.18]"
          >
            {PERSONAL_INFO.tagline}
          </motion.p>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 min-w-0">
            <motion.p
              initial={{ opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EDITORIAL_EASE }}
              className="text-base sm:text-lg font-medium text-[#302820] leading-relaxed max-w-xl"
            >
              CSE (AI/ML) student exploring full-stack development,
              problem-solving with C++, and Generative AI.
            </motion.p>

            <motion.p
              initial={{ opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.13, ease: EDITORIAL_EASE }}
              className="mt-4 text-[15px] sm:text-base text-[#81776D] leading-relaxed max-w-xl"
            >
              {PERSONAL_INFO.introduction}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0.92, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#302820] hover:bg-[#B77B63] text-[#F8F5EF] text-sm font-medium transition-colors duration-250 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EEE8DD]/75 hover:bg-[#EEE8DD] border border-[#DED7CC] hover:border-[#B77B63] text-[#302820] text-sm font-medium transition-colors duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
              >
                <Mail className="w-4 h-4 text-[#B77B63]" />
                Get In Touch
              </motion.a>
            </motion.div>

            {/* Social Profile Links */}
            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.19, ease: EDITORIAL_EASE }}
              className="mt-10 pt-6 border-t border-[#DED7CC] flex flex-wrap items-center gap-5"
            >
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#81776D]">
                Profiles
              </span>
              <div className="flex flex-wrap items-center gap-4">
                {socials.map(({ name, href, icon: Icon }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} profile`}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#302820] hover:text-[#B77B63] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63] rounded-md py-1"
                  >
                    <Icon className="w-4 h-4 text-[#81776D] group-hover:text-[#B77B63] transition-colors" />
                    <span>{name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right PB Monogram Visual */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 min-w-0"
          >
            <AvatarMonogram />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
