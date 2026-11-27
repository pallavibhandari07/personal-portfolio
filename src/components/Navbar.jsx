import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "../data/portfolioData";
import { EDITORIAL_EASE } from "../utils/motion";

export function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F5EF]/92 backdrop-blur-md border-b border-[#DED7CC] shadow-[0_8px_24px_-20px_rgba(48,40,32,0.18)]"
          : "bg-[#F8F5EF]/75 backdrop-blur-sm border-b border-[#DED7CC]/60"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between"
      >
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63] rounded-md py-1"
        >
          <motion.span
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="w-9 h-9 rounded-full bg-[#EEE8DD] border border-[#DED7CC] flex items-center justify-center font-display font-semibold text-sm tracking-tight text-[#302820] group-hover:border-[#B77B63] transition-colors"
          >
            <span>P</span>
            <span className="italic text-[#B77B63]">B</span>
          </motion.span>
          <span className="font-display font-medium text-base sm:text-[1.0625rem] text-[#302820] tracking-tight group-hover:text-[#B77B63] transition-colors">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63] rounded-md ${
                    isActive
                      ? "text-[#302820]"
                      : "text-[#81776D] hover:text-[#302820]"
                  }`}
                >
                  {item.label}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-3 right-3 -bottom-0.5 h-[1px] bg-[#B77B63]/45 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-3 right-3 -bottom-0.5 h-[1.5px] bg-[#B77B63]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden p-2 rounded-full text-[#302820] hover:bg-[#EEE8DD] border border-[#DED7CC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="md:hidden overflow-hidden border-t border-[#DED7CC] bg-[#F8F5EF]"
          >
            <ul className="max-w-6xl mx-auto px-5 py-4 divide-y divide-[#DED7CC]/60">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "text-[#B77B63]"
                          : "text-[#302820] hover:text-[#B77B63]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B77B63]" />
                      )}
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
