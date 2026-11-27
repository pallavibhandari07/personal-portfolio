import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO, SOCIAL_LINKS } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./Icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socials = [
    { name: "GitHub", href: SOCIAL_LINKS.github, icon: GitHubIcon },
    { name: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: LinkedInIcon },
    { name: "LeetCode", href: SOCIAL_LINKS.leetcode, icon: LeetCodeIcon },
    { name: "Email", href: SOCIAL_LINKS.email, icon: Mail },
  ];

  return (
    <footer className="border-t border-[#DED7CC] bg-[#EEE8DD]/70">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="max-w-6xl mx-auto px-5 sm:px-8 py-12"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <a href="#home" className="group inline-flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#F8F5EF] border border-[#DED7CC] group-hover:border-[#B77B63] flex items-center justify-center font-display font-semibold text-xs text-[#302820] transition-colors">
                <span>P</span>
                <span className="italic text-[#B77B63]">B</span>
              </span>
              <span className="font-display font-medium text-base text-[#302820] group-hover:text-[#B77B63] transition-colors">
                {PERSONAL_INFO.name}
              </span>
            </a>
            <p className="mt-2.5 text-xs text-[#81776D]">
              {PERSONAL_INFO.degree} · {PERSONAL_INFO.college} ·{" "}
              {PERSONAL_INFO.university}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-[#81776D] hover:text-[#B77B63] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {socials.map(({ name, href, icon: Icon }) => {
              const isExternal = href.startsWith("http");
              return (
                <motion.a
                  key={name}
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={name}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="p-2.5 rounded-full bg-[#F8F5EF] border border-[#DED7CC] text-[#81776D] hover:text-[#B77B63] hover:border-[#B77B63] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#DED7CC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#81776D]">
          <p>
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#81776D]">
            Crafted with React, Vite &amp; Tailwind CSS
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
