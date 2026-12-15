import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "../data/portfolioData";
import { EDITORIAL_EASE } from "../utils/motion";
import { formatDaysCount, getDaysSinceBirth } from "../utils/dateDays";
import { RiverBoatScene } from "./RiverBoatScene";

const HERO_NAV_LINKS = NAV_ITEMS;
const INTRO_SEGMENTS = [
  "A B.Tech undergraduate",
  "studying Computer Science",
  "and Engineering",
  "(AI & ML).",
];
const FULL_INTRO_SENTENCE = INTRO_SEGMENTS.join(" ");

// Precompute segment boundary indices so pauses naturally linger after each phrase
const SEGMENT_END_INDICES = INTRO_SEGMENTS.reduce((acc, seg, idx) => {
  const prevEnd = idx === 0 ? 0 : acc[idx - 1] + 1;
  acc.push(prevEnd + seg.length);
  return acc;
}, []);

export function Hero({ activeSection }) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [indiaTime, setIndiaTime] = useState("");
  const [daysAlive, setDaysAlive] = useState(() =>
    formatDaysCount(getDaysSinceBirth())
  );
  const [typedCount, setTypedCount] = useState(1);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let timerId;
    if (fadingOut) {
      timerId = setTimeout(() => {
        setFadingOut(false);
        setTypedCount(1);
      }, 550);
    } else if (typedCount >= FULL_INTRO_SENTENCE.length) {
      // Hold the completed sentence briefly before replaying cleanly
      timerId = setTimeout(() => {
        setFadingOut(true);
      }, 3600);
    } else {
      const atSegmentBoundary = SEGMENT_END_INDICES.slice(0, -1).includes(typedCount);
      const delay = atSegmentBoundary ? 280 : 54;
      timerId = setTimeout(() => {
        setTypedCount((prev) => prev + 1);
      }, delay);
    }

    return () => clearTimeout(timerId);
  }, [typedCount, fadingOut, prefersReducedMotion]);

  useEffect(() => {
    // Refresh once per minute so day counter updates automatically across midnight
    const dayTimer = setInterval(() => {
      setDaysAlive(formatDaysCount(getDaysSinceBirth()));
    }, 60000);
    return () => clearInterval(dayTimer);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIndiaTime(formatted.toUpperCase());
      } catch {
        setIndiaTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="room-ink sticky top-0 z-0 min-h-[100svh] max-h-[1080px] flex flex-col justify-between overflow-hidden"
    >
      {/* Top Hero Rail (matches siman.li .nav) */}
      <div className="relative z-20 px-[var(--pad)] border-b border-[#EFEADF]/80">
        <div className="min-h-[56px] flex items-center justify-between gap-6">
          <a
            href="#home"
            className="group relative inline-flex items-center gap-3 py-2 text-[14px] sm:text-[15px] uppercase tracking-[0.14em] text-[#EFEADF] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EFEADF]"
          >
            <span className="transition-opacity duration-300 group-hover:opacity-75">
              {PERSONAL_INFO.name.toUpperCase()}
            </span>
          </a>

          {/* Desktop Navigation (Home | Project | About) */}
          <nav
            aria-label="Top navigation"
            className="hidden md:flex items-center gap-7"
          >
            {HERO_NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`py-2 text-[13px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors hover:underline underline-offset-[5px] decoration-1 ${
                    isActive
                      ? "text-[#EFEADF] underline"
                      : "text-[#EFEADF]/80 hover:text-[#EFEADF]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="hero-mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2 border border-[#2E2C29] text-[#EFEADF] hover:border-[#EFEADF] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Hero Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="hero-mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="md:hidden overflow-hidden border-t border-[#2E2C29] bg-[#161511]"
            >
              <ul className="py-3 divide-y divide-[#2E2C29]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-3 text-xs uppercase tracking-[0.12em] text-[#EFEADF]/85 hover:text-[#EFEADF]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Intro Composition (matches siman.li .intro) */}
      <div className="relative z-10 px-[var(--pad)] pt-7 sm:pt-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-7 lg:gap-10">
        <div className="max-w-[920px]">
          <h1 className="font-serif italic font-normal text-[clamp(2.65rem,min(6.3vw,10.5svh),5.75rem)] leading-[1.03] tracking-[-0.02em] text-[#EFEADF]">
            Hi, I&apos;m Pallavi Bhandari.
          </h1>

          <p
            aria-label={FULL_INTRO_SENTENCE}
            className="mt-5 grid font-serif text-lg sm:text-2xl text-[#EFEADF]/85 tracking-tight max-w-2xl"
          >
            {/* Invisible full sentence reserves steady height to prevent layout shifts */}
            <span aria-hidden="true" className="col-start-1 row-start-1 invisible select-none">
              {FULL_INTRO_SENTENCE}_
            </span>
            <span
              aria-hidden="true"
              className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                fadingOut && !prefersReducedMotion ? "opacity-0" : "opacity-100"
              }`}
            >
              {prefersReducedMotion
                ? FULL_INTRO_SENTENCE
                : FULL_INTRO_SENTENCE.slice(0, typedCount)}
              {!prefersReducedMotion && (
                <span className="hero-blink ml-0.5 text-[#EFEADF]" aria-hidden="true">
                  _
                </span>
              )}
            </span>
          </p>
        </div>

        {/* Right Metadata Column (matches siman.li .roles) */}
        <motion.div
          initial={{ opacity: 0.92, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
          className="text-[13px] sm:text-[14px] leading-[1.85] text-[#A39E92] lg:text-right min-w-[240px] space-y-0.5"
        >
          <p className="text-[#EFEADF]">AI &amp; ML · Full-Stack</p>
          <p>
            {PERSONAL_INFO.college} · {PERSONAL_INFO.shortUniversity}
          </p>
          <p>Class of {PERSONAL_INFO.expectedGraduation}</p>
          <p>
            <a
              href="#about"
              className="text-[#EFEADF] hover:underline underline-offset-4 decoration-1"
            >
              [x] Open to opportunities
            </a>
          </p>
        </motion.div>
      </div>

      {/* Centerpiece Animated River, Moving Boat & Constellation Horizon (siman.li-inspired) */}
      <RiverBoatScene />

      {/* Bottom Hero Bar (matches siman.li .bar with dynamic days introduction) */}
      <div className="relative z-10 px-[var(--pad)] py-3.5 border-t border-[#EFEADF]/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[13px] text-[#A39E92]">
        <p className="m-0 font-serif text-[16px] sm:text-[18px] leading-snug text-[#EFEADF]">
          I&apos;ve been <em className="italic">Pallavi</em> for{" "}
          <span className="font-mono text-[14px] sm:text-[15px] tracking-[0.02em]">
            {daysAlive}
          </span>{" "}
          days.
        </p>

        <div className="flex items-center gap-2 text-[#A39E92]">
          <span>{PERSONAL_INFO.location}</span>
          {indiaTime && (
            <>
              <span>·</span>
              <time>{indiaTime} IST</time>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
