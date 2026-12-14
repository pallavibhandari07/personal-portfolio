import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { NAV_ITEMS, PERSONAL_INFO } from "../../data/portfolioData";
import { EDITORIAL_EASE } from "../../utils/motion";

const DETAIL_LINKS = NAV_ITEMS.map((item) => ({
  to: `/#${item.id}`,
  label: item.label,
}));

export function ProjectDetailNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="room-ink sticky top-0 z-40 border-b border-[var(--ink)]/85 bg-[#161511]/95 backdrop-blur-md">
      <div className="px-[var(--pad)] min-h-[56px] flex items-center justify-between gap-6">
        <Link
          to="/"
          className="text-[14px] sm:text-[15px] uppercase tracking-[0.14em] text-[var(--ink)] hover:underline underline-offset-[5px] decoration-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]"
        >
          {PERSONAL_INFO.name.toUpperCase()}
        </Link>

        <nav aria-label="Case study navigation" className="hidden md:flex items-center gap-7">
          {DETAIL_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="py-2 text-[13px] uppercase tracking-[0.06em] whitespace-nowrap text-[var(--mu)] hover:text-[var(--ink)] hover:underline underline-offset-[5px] decoration-1 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="detail-mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="detail-mobile-nav"
            aria-label="Mobile case study navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="md:hidden overflow-hidden border-t border-[var(--rule)] bg-[#161511]"
          >
            <ul className="px-[var(--pad)] py-3 divide-y divide-[var(--rule)]">
              {DETAIL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-xs uppercase tracking-[0.12em] text-[var(--ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
