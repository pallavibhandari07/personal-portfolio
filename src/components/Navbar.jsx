import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "../data/portfolioData";
import { EDITORIAL_EASE } from "../utils/motion";

const RAIL_LINKS = NAV_ITEMS;

export function Navbar({ activeSection }) {
  const [floatingVisible, setFloatingVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("home");
      const threshold = heroEl ? heroEl.offsetHeight * 0.72 : 520;
      setFloatingVisible(window.scrollY > threshold);
    };
    onScroll();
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
    <>
      {/* Floating Sticky Navigation Bar (appears on scroll past Hero, inspired by siman.li .nav--float) */}
      <header
        aria-label="Floating navigation"
        className={`fixed top-0 left-0 right-0 z-50 bg-[#161511]/92 backdrop-blur-md border-b border-[#2E2C29] transition-transform duration-400 ease-[cubic-bezier(.22,.61,.36,1)] ${
          floatingVisible ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        <div className="px-[var(--pad)] min-h-[56px] flex items-center justify-between gap-6">
          <a
            href="#home"
            className="group inline-flex items-center text-[14px] uppercase tracking-[0.14em] text-[#EFEADF] hover:text-[#A39E92] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EFEADF]"
          >
            <span>{PERSONAL_INFO.name.toUpperCase()}</span>
          </a>

          {/* Desktop Links (Home | Project | About) */}
          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-7">
            {RAIL_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-[13px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors hover:underline underline-offset-[5px] decoration-1 ${
                    isActive
                      ? "text-[#EFEADF] underline"
                      : "text-[#A39E92] hover:text-[#EFEADF]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="floating-mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-2 border border-[#2E2C29] text-[#EFEADF] hover:border-[#EFEADF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EFEADF]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && floatingVisible && (
            <motion.nav
              id="floating-mobile-menu"
              aria-label="Mobile sections"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="md:hidden overflow-hidden border-t border-[#2E2C29] bg-[#161511]"
            >
              <ul className="px-[var(--pad)] py-3 divide-y divide-[#2E2C29]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between py-3 text-xs uppercase tracking-[0.12em] transition-colors ${
                          isActive ? "text-[#EFEADF]" : "text-[#A39E92] hover:text-[#EFEADF]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="text-[10px]">[x]</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
