import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";
import { SolinStageExhibit, WireframeCorridorRoom } from "./SolinStageCanvas";
import { SolinCaseSheet } from "./SolinCaseSheet";
import { SolinRollTitle } from "./SolinRollTitle";

gsap.registerPlugin(ScrollTrigger);

const STAGE_META = {
  "event-venue-booking": {
    tag: "EVENTBOOK",
    shortName: "Event Booking",
    bg: "#EAEAE6",
    fg: "#121213",
    mu: "#55555B",
    line: "rgba(18,18,19,0.16)",
    wire: "rgba(18,18,19,0.08)",
    isLight: true,
    lead: "Full-stack campus & community venue reservation system.",
  },
  showtime: {
    tag: "SHOWTIME",
    shortName: "ShowTime",
    bg: "#0C0C0D",
    fg: "#F3F3F0",
    mu: "#9E9EA6",
    line: "rgba(255,255,255,0.16)",
    wire: "rgba(255,255,255,0.08)",
    isLight: false,
    lead: "Instant TV show explorer powered by live TVMaze metadata.",
  },
  "qr-code-generator": {
    tag: "QR STUDIO",
    shortName: "QR Generator",
    bg: "#ECE9E1",
    fg: "#121213",
    mu: "#55555B",
    line: "rgba(18,18,19,0.16)",
    wire: "rgba(18,18,19,0.08)",
    isLight: true,
    lead: "Client-side ISO/IEC 18004 QR matrix encoder & PNG studio.",
  },
  crm360: {
    tag: "CRM 360",
    shortName: "CRM360",
    bg: "#101114",
    fg: "#F3F3F0",
    mu: "#9E9EA6",
    line: "rgba(255,255,255,0.16)",
    wire: "rgba(255,255,255,0.08)",
    isLight: false,
    lead: "Modular Express & MongoDB REST API with Bcrypt & JWT auth.",
  },
  "hr-policy-assistant": {
    tag: "HR POLICY",
    shortName: "HR Policy AI",
    bg: "#EBEBE6",
    fg: "#121213",
    mu: "#55555B",
    line: "rgba(18,18,19,0.16)",
    wire: "rgba(18,18,19,0.08)",
    isLight: true,
    lead: "Evidence-grounded HR policy RAG assistant with cited pages.",
  },
  "bhagavad-gita-rag": {
    tag: "GITA RAG",
    shortName: "Gita Chatbot",
    bg: "#0B0C0E",
    fg: "#F3F3F0",
    mu: "#9E9EA6",
    line: "rgba(255,255,255,0.16)",
    wire: "rgba(255,255,255,0.08)",
    isLight: false,
    lead: "Lightweight TF-IDF cosine retrieval over the Bhagavad Gita.",
  },
  "basic-tutor-chatbot": {
    tag: "AI TUTOR",
    shortName: "Tutor Chatbot",
    bg: "#E8E5DC",
    fg: "#121213",
    mu: "#55555B",
    line: "rgba(18,18,19,0.16)",
    wire: "rgba(18,18,19,0.08)",
    isLight: true,
    lead: "Multi-mode Streamlit learning assistant with Gemini synthesis.",
  },
};

// Order strictly preserves the two separate categories sequentially
const ORDERED_PROJECTS = [
  ...PROJECTS.filter((p) => p.category === PROJECT_CATEGORIES.web.categoryKey),
  ...PROJECTS.filter((p) => p.category === PROJECT_CATEGORIES.ai.categoryKey),
];

const TOTAL_STAGES = ORDERED_PROJECTS.length;

export function Projects() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const trackFillRef = useRef(null);
  const trackKnobRef = useRef(null);
  const desktopParallaxRef = useRef(null);

  const scrollTriggerRef = useRef(null);
  const timelineRef = useRef(null);
  const scrollTweenRef = useRef(null);
  const activeIndexRef = useRef(0);
  const isDraggingTrackRef = useRef(false);
  const touchStartXRef = useRef(null);
  const mouseQuickXRef = useRef(null);
  const mouseQuickYRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDraggingTrack, setIsDraggingTrack] = useState(false);
  const [drawerProject, setDrawerProject] = useState(null);

  // Sync deep-link hashes (#web / #ai) cleanly on mount
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#ai") {
      activeIndexRef.current = 4;
      setActiveIndex(4);
    } else if (hash === "#web") {
      activeIndexRef.current = 0;
      setActiveIndex(0);
    }
  }, []);

  // Build unified GSAP ScrollTrigger master timeline (all exhibits, HUDs, colors, track & corridor synced)
  useLayoutEffect(() => {
    const containerEl = containerRef.current;
    const stickyEl = stickyRef.current;
    if (!containerEl || !stickyEl) return undefined;

    const firstTheme = STAGE_META[ORDERED_PROJECTS[0].slug] || STAGE_META["event-venue-booking"];

    const ctx = gsap.context(() => {
      // Smooth GPU-only pointer parallax decoupled from ScrollTrigger
      if (desktopParallaxRef.current && !prefersReducedMotion) {
        mouseQuickXRef.current = gsap.quickTo(desktopParallaxRef.current, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        mouseQuickYRef.current = gsap.quickTo(desktopParallaxRef.current, "y", {
          duration: 0.45,
          ease: "power3.out",
        });
      }

      gsap.set(stickyEl, {
        backgroundColor: firstTheme.bg,
        color: firstTheme.fg,
        "--stage-mu": firstTheme.mu,
        "--stage-line": firstTheme.line,
        "--stage-wire": firstTheme.wire,
      });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });
      timelineRef.current = tl;

      // 1. Continuous Track Progress Fill & Knob across [0 .. TOTAL_STAGES - 1]
      if (trackFillRef.current) {
        tl.fromTo(
          trackFillRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: TOTAL_STAGES - 1, ease: "none" },
          0
        );
      }
      if (trackKnobRef.current) {
        tl.fromTo(
          trackKnobRef.current,
          { left: "0%" },
          { left: "100%", duration: TOTAL_STAGES - 1, ease: "none" },
          0
        );
      }

      // 2. Architectural Wireframe Corridor Continuous Depth Travel
      const corridorSvg = containerEl.querySelector("[data-corridor-svg]");
      if (corridorSvg && !prefersReducedMotion) {
        gsap.set(corridorSvg, { scale: 1, x: 0, rotation: 0 });
        for (let i = 0; i < TOTAL_STAGES - 1; i++) {
          const swingDir = i % 2 === 0 ? 1 : -1;
          tl.to(
            corridorSvg,
            {
              scale: 1.09,
              x: swingDir * -26,
              rotation: swingDir * 1.25,
              duration: 0.5,
              ease: "power1.inOut",
            },
            i
          );
          tl.to(
            corridorSvg,
            {
              scale: 1,
              x: 0,
              rotation: 0,
              duration: 0.5,
              ease: "power1.inOut",
            },
            i + 0.5
          );
        }
      }

      // 3. Synchronized Background Colour & Ink Contrast Polarity Transitions
      for (let i = 0; i < TOTAL_STAGES - 1; i++) {
        const nextTheme =
          STAGE_META[ORDERED_PROJECTS[i + 1].slug] || STAGE_META["event-venue-booking"];

        if (prefersReducedMotion) {
          tl.set(
            stickyEl,
            {
              backgroundColor: nextTheme.bg,
              color: nextTheme.fg,
              "--stage-mu": nextTheme.mu,
              "--stage-line": nextTheme.line,
              "--stage-wire": nextTheme.wire,
            },
            i + 0.5
          );
        } else {
          tl.to(
            stickyEl,
            {
              backgroundColor: nextTheme.bg,
              duration: 0.72,
              ease: "power1.inOut",
            },
            i + 0.14
          );
          tl.to(
            stickyEl,
            {
              color: nextTheme.fg,
              "--stage-mu": nextTheme.mu,
              "--stage-line": nextTheme.line,
              "--stage-wire": nextTheme.wire,
              duration: 0.02,
              ease: "none",
            },
            i + 0.49
          );
        }
      }

      // 4. Spatial Cross-Scrub Exhibits (Desktop + Mobile) & Editorial HUD Columns
      ORDERED_PROJECTS.forEach((_, i) => {
        ["desktop", "mobile"].forEach((variant) => {
          const prefix = `${variant}-${i}`;
          const exhibit = containerEl.querySelector(`[data-stage-exhibit="${prefix}"]`);
          const art = containerEl.querySelector(`[data-stage-art="${prefix}"]`);
          const platter = containerEl.querySelector(`[data-stage-platter="${prefix}"]`);
          const chips = containerEl.querySelector(`[data-stage-chips="${prefix}"]`);

          if (!exhibit) return;

          if (i === 0) {
            gsap.set(exhibit, {
              autoAlpha: 1,
              xPercent: 0,
              y: 0,
              scale: 1,
              rotation: 0,
            });
            if (art) gsap.set(art, { x: 0, y: 0, scale: 1 });
            if (platter) gsap.set(platter, { x: 0, scale: 1 });
            if (chips) gsap.set(chips, { x: 0, scale: 1 });
          } else {
            gsap.set(
              exhibit,
              prefersReducedMotion
                ? { autoAlpha: 0, xPercent: 0, y: 0, scale: 1, rotation: 0 }
                : { autoAlpha: 0, xPercent: 48, y: 18, scale: 0.78, rotation: 3.5 }
            );
            if (!prefersReducedMotion) {
              if (art) gsap.set(art, { x: 26, y: 16, scale: 0.88 });
              if (platter) gsap.set(platter, { x: -22, scale: 0.9 });
              if (chips) gsap.set(chips, { x: 36, scale: 1.12 });
            }

            if (prefersReducedMotion) {
              tl.set(exhibit, { autoAlpha: 1 }, i - 0.5);
            } else {
              const enterAt = i - 0.72;
              tl.to(
                exhibit,
                {
                  autoAlpha: 1,
                  xPercent: 0,
                  y: 0,
                  scale: 1,
                  rotation: 0,
                  duration: 0.72,
                  ease: "power2.out",
                },
                enterAt
              );
              if (art) {
                tl.to(art, { x: 0, y: 0, scale: 1, duration: 0.72, ease: "power2.out" }, enterAt);
              }
              if (platter) {
                tl.to(platter, { x: 0, scale: 1, duration: 0.72, ease: "power2.out" }, enterAt);
              }
              if (chips) {
                tl.to(chips, { x: 0, scale: 1, duration: 0.72, ease: "power2.out" }, enterAt);
              }
            }
          }

          if (i < TOTAL_STAGES - 1) {
            if (prefersReducedMotion) {
              tl.set(exhibit, { autoAlpha: 0 }, i + 0.5);
            } else {
              const exitAt = i + 0.04;
              tl.to(
                exhibit,
                {
                  autoAlpha: 0,
                  xPercent: -48,
                  y: -16,
                  scale: 0.78,
                  rotation: -3.5,
                  duration: 0.72,
                  ease: "power2.in",
                },
                exitAt
              );
              if (art) {
                tl.to(art, { x: -26, y: -16, scale: 0.88, duration: 0.72, ease: "power2.in" }, exitAt);
              }
              if (platter) {
                tl.to(platter, { x: 22, scale: 0.9, duration: 0.72, ease: "power2.in" }, exitAt);
              }
              if (chips) {
                tl.to(chips, { x: -36, scale: 1.12, duration: 0.72, ease: "power2.in" }, exitAt);
              }
            }
          }
        });

        // Desktop Left & Right Asymmetric HUD Columns + Individual Character Scroll Reveals
        const hudLeft = containerEl.querySelector(`[data-stage-left="${i}"]`);
        const hudRight = containerEl.querySelector(`[data-stage-right="${i}"]`);
        const hudCopy = containerEl.querySelector(`[data-stage-copy="${i}"]`);
        const mobHud = containerEl.querySelector(`[data-mobile-hud="${i}"]`);
        const mobCopy = containerEl.querySelector(`[data-mobile-copy="${i}"]`);
        const deskChars = containerEl.querySelectorAll(`[data-stage-char="desktop-${i}"]`);
        const mobChars = containerEl.querySelectorAll(`[data-stage-char="mobile-${i}"]`);

        if (i === 0) {
          if (hudLeft) gsap.set(hudLeft, { autoAlpha: 1, y: 0 });
          if (hudRight) gsap.set(hudRight, { autoAlpha: 1, y: 0 });
          if (hudCopy) gsap.set(hudCopy, { autoAlpha: 1, y: 0 });
          if (mobHud) gsap.set(mobHud, { autoAlpha: 1, xPercent: 0 });
          if (mobCopy) gsap.set(mobCopy, { autoAlpha: 1, y: 0 });
          if (deskChars.length) gsap.set(deskChars, { yPercent: 0 });
          if (mobChars.length) gsap.set(mobChars, { yPercent: 0 });
        } else {
          if (hudLeft) gsap.set(hudLeft, { autoAlpha: 0, y: 0 });
          if (hudRight) {
            gsap.set(hudRight, prefersReducedMotion ? { autoAlpha: 0 } : { autoAlpha: 0, y: 30 });
          }
          if (hudCopy) {
            gsap.set(hudCopy, prefersReducedMotion ? { autoAlpha: 0 } : { autoAlpha: 0, y: 24 });
          }
          if (mobHud) gsap.set(mobHud, { autoAlpha: 0, xPercent: 0 });
          if (mobCopy) {
            gsap.set(mobCopy, prefersReducedMotion ? { autoAlpha: 0 } : { autoAlpha: 0, y: 18 });
          }
          if (!prefersReducedMotion) {
            if (deskChars.length) gsap.set(deskChars, { yPercent: 118 });
            if (mobChars.length) gsap.set(mobChars, { yPercent: 118 });
          }

          if (prefersReducedMotion) {
            if (hudLeft) tl.set(hudLeft, { autoAlpha: 1 }, i - 0.5);
            if (hudRight) tl.set(hudRight, { autoAlpha: 1 }, i - 0.5);
            if (hudCopy) tl.set(hudCopy, { autoAlpha: 1 }, i - 0.5);
            if (mobHud) tl.set(mobHud, { autoAlpha: 1 }, i - 0.5);
            if (mobCopy) tl.set(mobCopy, { autoAlpha: 1 }, i - 0.5);
          } else {
            if (hudLeft) {
              tl.to(hudLeft, { autoAlpha: 1, duration: 0.14, ease: "none" }, i - 0.68);
            }
            if (mobHud) {
              tl.to(mobHud, { autoAlpha: 1, duration: 0.14, ease: "none" }, i - 0.68);
            }
            if (deskChars.length) {
              tl.to(
                deskChars,
                {
                  yPercent: 0,
                  duration: 0.42,
                  stagger: { amount: 0.24, from: "start" },
                  ease: "power3.out",
                },
                i - 0.66
              );
            }
            if (mobChars.length) {
              tl.to(
                mobChars,
                {
                  yPercent: 0,
                  duration: 0.42,
                  stagger: { amount: 0.24, from: "start" },
                  ease: "power3.out",
                },
                i - 0.66
              );
            }
            if (hudCopy) {
              tl.to(hudCopy, { autoAlpha: 1, y: 0, duration: 0.48, ease: "power2.out" }, i - 0.52);
            }
            if (hudRight) {
              tl.to(hudRight, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, i - 0.48);
            }
            if (mobCopy) {
              tl.to(mobCopy, { autoAlpha: 1, y: 0, duration: 0.46, ease: "power2.out" }, i - 0.52);
            }
          }
        }

        if (i < TOTAL_STAGES - 1) {
          if (prefersReducedMotion) {
            if (hudLeft) tl.set(hudLeft, { autoAlpha: 0 }, i + 0.5);
            if (hudRight) tl.set(hudRight, { autoAlpha: 0 }, i + 0.5);
            if (hudCopy) tl.set(hudCopy, { autoAlpha: 0 }, i + 0.5);
            if (mobHud) tl.set(mobHud, { autoAlpha: 0 }, i + 0.5);
            if (mobCopy) tl.set(mobCopy, { autoAlpha: 0 }, i + 0.5);
          } else {
            if (deskChars.length) {
              tl.to(
                deskChars,
                {
                  yPercent: -118,
                  duration: 0.34,
                  stagger: { amount: 0.18, from: "start" },
                  ease: "power2.in",
                },
                i + 0.04
              );
            }
            if (mobChars.length) {
              tl.to(
                mobChars,
                {
                  yPercent: -118,
                  duration: 0.34,
                  stagger: { amount: 0.18, from: "start" },
                  ease: "power2.in",
                },
                i + 0.04
              );
            }
            if (hudCopy) {
              tl.to(hudCopy, { autoAlpha: 0, y: -24, duration: 0.38, ease: "power2.in" }, i + 0.04);
            }
            if (hudRight) {
              tl.to(hudRight, { autoAlpha: 0, y: -28, duration: 0.42, ease: "power2.in" }, i + 0.04);
            }
            if (mobCopy) {
              tl.to(mobCopy, { autoAlpha: 0, y: -18, duration: 0.38, ease: "power2.in" }, i + 0.04);
            }
            if (hudLeft) {
              tl.to(hudLeft, { autoAlpha: 0, duration: 0.08, ease: "none" }, i + 0.52);
            }
            if (mobHud) {
              tl.to(mobHud, { autoAlpha: 0, duration: 0.08, ease: "none" }, i + 0.52);
            }
          }
        }
      });

      // Stage 0 Initial Entry from Hero: letters climb smoothly from below as #projects enters
      if (!prefersReducedMotion) {
        const enterDesk = containerEl.querySelectorAll('[data-stage0-enter="desktop-0"]');
        const enterMob = containerEl.querySelectorAll('[data-stage0-enter="mobile-0"]');
        if (enterDesk.length || enterMob.length) {
          const entryTl = gsap.timeline({ paused: true });
          if (enterDesk.length) {
            gsap.set(enterDesk, { yPercent: 118 });
            entryTl.to(
              enterDesk,
              {
                yPercent: 0,
                duration: 0.56,
                stagger: { amount: 0.44, from: "start" },
                ease: "power3.out",
              },
              0
            );
          }
          if (enterMob.length) {
            gsap.set(enterMob, { yPercent: 118 });
            entryTl.to(
              enterMob,
              {
                yPercent: 0,
                duration: 0.56,
                stagger: { amount: 0.44, from: "start" },
                ease: "power3.out",
              },
              0
            );
          }
          ScrollTrigger.create({
            trigger: containerEl,
            start: "top 72%",
            end: "top top",
            scrub: 0.35,
            animation: entryTl,
            invalidateOnRefresh: true,
          });
        }
      }

      const st = ScrollTrigger.create({
        trigger: containerEl,
        start: "top top",
        end: "bottom bottom",
        scrub: prefersReducedMotion ? false : 0.45,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            TOTAL_STAGES - 1,
            Math.max(0, Math.round(self.progress * (TOTAL_STAGES - 1)))
          );
          if (nextIdx !== activeIndexRef.current) {
            activeIndexRef.current = nextIdx;
            setActiveIndex(nextIdx);
          }
        },
      });
      scrollTriggerRef.current = st;

      // Ensure ScrollTrigger positions recalculate cleanly after font load & layout shifts
      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      let resizeObserver;
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh());
        resizeObserver.observe(containerEl);
      }
      document.fonts?.ready?.then(() => ScrollTrigger.refresh());
      const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
        resizeObserver?.disconnect();
      };
    }, containerRef);

    const cancelScrollTween = () => {
      scrollTweenRef.current?.kill();
      scrollTweenRef.current = null;
    };
    window.addEventListener("wheel", cancelScrollTween, { passive: true });
    window.addEventListener("touchstart", cancelScrollTween, { passive: true });

    return () => {
      cancelScrollTween();
      window.removeEventListener("wheel", cancelScrollTween);
      window.removeEventListener("touchstart", cancelScrollTween);
      scrollTriggerRef.current = null;
      timelineRef.current = null;
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  const scrollToProgressRatio = (ratio, smooth = true) => {
    const clampedRatio = Math.max(0, Math.min(1, ratio));
    const el = containerRef.current;
    if (!el) return;

    const st = scrollTriggerRef.current;
    const start = st ? st.start : el.getBoundingClientRect().top + window.scrollY;
    const end = st ? st.end : start + Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = start + clampedRatio * Math.max(1, end - start);

    scrollTweenRef.current?.kill();
    scrollTweenRef.current = null;

    if (!smooth || prefersReducedMotion) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      return;
    }

    const proxy = { y: window.scrollY };
    scrollTweenRef.current = gsap.to(proxy, {
      y: targetY,
      duration: 0.78,
      ease: "power3.inOut",
      onUpdate: () => {
        window.scrollTo({ top: proxy.y, behavior: "instant" });
      },
      onComplete: () => {
        scrollTweenRef.current = null;
      },
    });
  };

  const jumpToStage = (targetIdx) => {
    const clamped = Math.max(0, Math.min(TOTAL_STAGES - 1, targetIdx));
    scrollToProgressRatio(clamped / (TOTAL_STAGES - 1), true);
  };

  const scrubTrackAtClientX = (clientX) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    scrollToProgressRatio(ratio, false);
  };

  const handleTrackPointerDown = (e) => {
    isDraggingTrackRef.current = true;
    setIsDraggingTrack(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scrubTrackAtClientX(e.clientX);
  };

  const handleTrackPointerMove = (e) => {
    if (!isDraggingTrackRef.current) return;
    scrubTrackAtClientX(e.clientX);
  };

  const handleTrackPointerEnd = (e) => {
    if (!isDraggingTrackRef.current) return;
    isDraggingTrackRef.current = false;
    setIsDraggingTrack(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      jumpToStage(deltaX < 0 ? activeIndexRef.current + 1 : activeIndexRef.current - 1);
    }
  };

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !mouseQuickXRef.current || !mouseQuickYRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseQuickXRef.current(nx * 22);
    mouseQuickYRef.current(ny * 14);
  };

  const activeProject = ORDERED_PROJECTS[activeIndex] || ORDERED_PROJECTS[0];
  const isWebCategory = activeProject.category === PROJECT_CATEGORIES.web.categoryKey;
  const nextProject =
    activeIndex < TOTAL_STAGES - 1 ? ORDERED_PROJECTS[activeIndex + 1] : null;

  return (
    <section
      ref={containerRef}
      id="projects"
      aria-label="Selected Projects Showcase"
      className="solin-projects relative select-text"
      style={{ height: `${TOTAL_STAGES * 100}svh` }}
    >
      {/* Category Scroll Anchors so /#web and /#ai deep links land accurately */}
      <div
        id="web"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-px h-px"
      />
      <div
        id="ai"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 w-px h-px"
        style={{ top: `${(4 / TOTAL_STAGES) * 100}%` }}
      />

      {/* Sticky Viewport Stage Frame Driven Continuously by GSAP ScrollTrigger */}
      <div
        ref={stickyRef}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between"
      >
        {/* Top Category Switcher Row (safely clear of 56px fixed Navbar) */}
        <div
          className="relative z-20 pt-[68px] sm:pt-[74px] px-[var(--solin-gutter)] flex flex-wrap items-center justify-between gap-3 border-b"
          style={{ borderColor: "var(--stage-line, rgba(18,18,19,0.16))" }}
        >
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pb-3 text-[11px] sm:text-[12px] solin-mono uppercase tracking-[0.06em]">
            <button
              type="button"
              onClick={() => jumpToStage(0)}
              className={`inline-flex items-center gap-2 transition-opacity ${
                isWebCategory ? "opacity-100 font-medium" : "opacity-55 hover:opacity-90"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  isWebCategory ? "bg-[#FF521B]" : "bg-current opacity-40"
                }`}
              />
              <span>Selected Web, Identity &amp; Front-end</span>
            </button>

            <span aria-hidden="true" style={{ color: "var(--stage-mu)" }}>
              /
            </span>

            <button
              type="button"
              onClick={() => jumpToStage(4)}
              className={`inline-flex items-center gap-2 transition-opacity ${
                !isWebCategory ? "opacity-100 font-medium" : "opacity-55 hover:opacity-90"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  !isWebCategory ? "bg-[#FF521B]" : "bg-current opacity-40"
                }`}
              />
              <span>Selected AI &amp; Creative Technology Projects</span>
            </button>
          </div>

          <div
            className="pb-3 solin-mono text-[11px] sm:text-[12px] tracking-[0.12em] uppercase"
            style={{ color: "var(--stage-mu)" }}
          >
            Stage {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(TOTAL_STAGES).padStart(2, "0")}
          </div>
        </div>

        {/* Center Interactive Zone: 3D Corridor + All 7 Scrubbed Spatial Exhibits & HUD Panels */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center">
          {/* Desktop Wireframe Corridor & Pointer-Parallax Exhibits */}
          <div className="hidden lg:block absolute inset-0 overflow-hidden">
            <WireframeCorridorRoom />
            <div
              ref={desktopParallaxRef}
              className="relative z-10 w-full h-full will-change-transform pointer-events-none"
            >
              {ORDERED_PROJECTS.map((project, idx) => {
                const theme = STAGE_META[project.slug] || STAGE_META["event-venue-booking"];
                return (
                  <SolinStageExhibit
                    key={`exhibit-desktop-${project.id}`}
                    project={project}
                    theme={theme}
                    stageTag={theme.tag}
                    index={idx}
                    variant="desktop"
                  />
                );
              })}
            </div>
          </div>

          {/* Desktop Left & Right Asymmetric HUD Columns Stacked & Cross-Scrubbed by GSAP */}
          <div className="hidden lg:block relative z-20 w-full h-full pointer-events-none">
            {ORDERED_PROJECTS.map((project, idx) => {
              const theme = STAGE_META[project.slug] || STAGE_META["event-venue-booking"];
              const isCurrent = idx === activeIndex;
              return (
                <div
                  key={`hud-desktop-${project.id}`}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 ${
                    isCurrent ? "z-10" : "z-0 pointer-events-none"
                  }`}
                >
                  {/* Left Editorial Column */}
                  <div
                    data-stage-left={idx}
                    className={`will-change-transform absolute top-[clamp(44px,8vh,88px)] ${
                      isCurrent ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                    style={{
                      left: "var(--solin-gutter)",
                      width: "min(26vw, 360px)",
                    }}
                  >
                    <p
                      className="solin-mono text-[12px] uppercase tracking-[0.1em] mb-2"
                      style={{ color: theme.mu }}
                    >
                      {project.category} · {String(idx + 1).padStart(2, "0")}
                    </p>

                    <h2 className="solin-title text-[clamp(2rem,3vw,3.1rem)] mb-3">
                      <SolinRollTitle
                        text={project.title}
                        mode="gsap"
                        stageKey={`desktop-${idx}`}
                        enableEntryWrapper={idx === 0}
                      />
                    </h2>

                    <div data-stage-copy={idx} className="will-change-transform">
                      <p className="solin-lead text-[clamp(1rem,1.25vw,1.22rem)]">
                        {theme.lead}
                      </p>

                      <p
                        className="mt-3 text-[13.5px] leading-[1.48] max-w-[38ch]"
                        style={{ color: theme.mu }}
                      >
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-4 solin-mono text-[12px]">
                        <button
                          type="button"
                          tabIndex={isCurrent ? 0 : -1}
                          onClick={() => setDrawerProject(project)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] font-medium transition-transform hover:scale-[1.03]"
                          style={{
                            backgroundColor: theme.isLight ? "#121213" : "#F3F3F0",
                            color: theme.isLight ? "#F3F3F0" : "#121213",
                          }}
                        >
                          <span>Open Case Sheet</span>
                          <span aria-hidden="true">↗</span>
                        </button>

                        <Link
                          to={`/projects/${project.slug}`}
                          tabIndex={isCurrent ? 0 : -1}
                          className="underline underline-offset-4 hover:text-[#FF521B] transition-colors"
                        >
                          Full Page →
                        </Link>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isCurrent ? 0 : -1}
                          className="underline underline-offset-4 hover:text-[#FF521B] transition-colors"
                          style={{ color: theme.mu }}
                        >
                          GitHub ↗
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isCurrent ? 0 : -1}
                            className="underline underline-offset-4 text-[#FF521B]"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Editorial Column */}
                  <div
                    data-stage-right={idx}
                    className={`will-change-transform absolute top-[clamp(44px,8vh,88px)] ${
                      isCurrent ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                    style={{
                      right: "var(--solin-gutter)",
                      width: "min(26vw, 360px)",
                    }}
                  >
                    <p
                      className="solin-mono text-[12px] uppercase tracking-[0.1em] mb-3"
                      style={{ color: theme.mu }}
                    >
                      Key Features &amp; Implementation
                    </p>
                    <ul className="space-y-2.5 text-[13.5px] leading-[1.4]">
                      {project.features.slice(0, 3).map((feat) => (
                        <li key={feat.title} className="flex gap-2">
                          <span className="text-[#FF521B] shrink-0">–</span>
                          <span>
                            <strong className="font-semibold">{feat.title}:</strong>{" "}
                            <span style={{ color: theme.mu }}>{feat.detail}</span>
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="mt-5 pt-4 solin-mono text-[12px]"
                      style={{ borderTop: `1px solid ${theme.line}` }}
                    >
                      <p
                        className="uppercase tracking-[0.12em] text-[10.5px] mb-1.5"
                        style={{ color: theme.mu }}
                      >
                        Stack
                      </p>
                      <p>{project.techStack.join(" · ")}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tablet & Mobile Swipeable Scrubbed Stage Layout (< 1024px) */}
          <div className="lg:hidden relative z-20 w-full h-full flex flex-col justify-between px-4 py-2 overflow-hidden">
            <div className="relative h-[220px] sm:h-[255px] shrink-0 flex items-center justify-center overflow-hidden">
              <WireframeCorridorRoom />
              <div className="relative z-10 w-full h-full scale-[0.76] sm:scale-[0.88] origin-center">
                {ORDERED_PROJECTS.map((project, idx) => {
                  const theme = STAGE_META[project.slug] || STAGE_META["event-venue-booking"];
                  return (
                    <SolinStageExhibit
                      key={`exhibit-mobile-${project.id}`}
                      project={project}
                      theme={theme}
                      stageTag={theme.tag}
                      index={idx}
                      variant="mobile"
                    />
                  );
                })}
              </div>
            </div>

            <div className="relative flex-1 min-h-0">
              {ORDERED_PROJECTS.map((project, idx) => {
                const theme = STAGE_META[project.slug] || STAGE_META["event-venue-booking"];
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={`hud-mobile-${project.id}`}
                    data-mobile-hud={idx}
                    aria-hidden={!isCurrent}
                    className={`will-change-transform absolute inset-0 flex flex-col justify-center space-y-2.5 ${
                      isCurrent ? "z-10 pointer-events-auto" : "z-0 pointer-events-none"
                    }`}
                  >
                    <p
                      className="solin-mono text-[11px] uppercase tracking-[0.1em]"
                      style={{ color: theme.mu }}
                    >
                      {project.category} · {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(TOTAL_STAGES).padStart(2, "0")}
                    </p>
                    <h2 className="solin-title text-[1.9rem] sm:text-[2.3rem]">
                      <SolinRollTitle
                        text={project.title}
                        mode="gsap"
                        stageKey={`mobile-${idx}`}
                        enableEntryWrapper={idx === 0}
                      />
                    </h2>
                    <div data-mobile-copy={idx} className="space-y-2.5 will-change-transform">
                      <p
                        className="text-[13.5px] leading-[1.45] line-clamp-3"
                        style={{ color: theme.mu }}
                      >
                        {project.description}
                      </p>
                      <p className="solin-mono text-[11px]" style={{ color: theme.mu }}>
                        {project.techStack.slice(0, 5).join(" · ")}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-3.5 solin-mono text-[11.5px]">
                        <button
                          type="button"
                          tabIndex={isCurrent ? 0 : -1}
                          onClick={() => setDrawerProject(project)}
                          className="px-3 py-1.5 rounded-[3px] font-medium"
                          style={{
                            backgroundColor: theme.isLight ? "#121213" : "#F3F3F0",
                            color: theme.isLight ? "#F3F3F0" : "#121213",
                          }}
                        >
                          Case Sheet ↗
                        </button>
                        <Link
                          to={`/projects/${project.slug}`}
                          tabIndex={isCurrent ? 0 : -1}
                          className="underline underline-offset-4"
                        >
                          Details →
                        </Link>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isCurrent ? 0 : -1}
                          className="underline underline-offset-4"
                          style={{ color: theme.mu }}
                        >
                          GitHub ↗
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isCurrent ? 0 : -1}
                            className="underline underline-offset-4 text-[#FF521B]"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Interactive Stage Rail matching andreysol.in .rail */}
        <div
          className="relative z-20 px-[var(--solin-gutter)] pb-3 sm:pb-4 pt-2 border-t"
          style={{ borderColor: "var(--stage-line, rgba(18,18,19,0.16))" }}
        >
          {/* Quick Next Stage Link + Prev/Next Controls */}
          <div className="flex items-center justify-between gap-4 mb-2.5 solin-mono text-[11.5px]">
            {nextProject ? (
              <button
                type="button"
                onClick={() => jumpToStage(activeIndex + 1)}
                className="underline underline-offset-4 hover:text-[#FF521B] transition-colors"
              >
                Next: {nextProject.title} ↓
              </button>
            ) : (
              <a
                href="#about"
                className="underline underline-offset-4 hover:text-[#FF521B] transition-colors"
              >
                Continue to About ↓
              </a>
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => jumpToStage(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous project stage"
                className="inline-flex items-center gap-1 disabled:opacity-30 hover:text-[#FF521B] transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                type="button"
                onClick={() => jumpToStage(activeIndex + 1)}
                disabled={activeIndex === TOTAL_STAGES - 1}
                aria-label="Next project stage"
                className="inline-flex items-center gap-1 disabled:opacity-30 hover:text-[#FF521B] transition-colors"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Continuous Interactive Scrubbable Track Line & Knob matching andreysol.in .track */}
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Project timeline progress"
            aria-valuemin={1}
            aria-valuemax={TOTAL_STAGES}
            aria-valuenow={activeIndex + 1}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerEnd}
            onPointerCancel={handleTrackPointerEnd}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") jumpToStage(activeIndex + 1);
              if (e.key === "ArrowLeft") jumpToStage(activeIndex - 1);
            }}
            className="hidden sm:flex items-center relative h-5 mb-1.5 cursor-grab active:cursor-grabbing touch-none group select-none"
          >
            <div
              className="w-full h-px"
              style={{ backgroundColor: "var(--stage-line, rgba(18,18,19,0.16))" }}
            />
            <div
              ref={trackFillRef}
              data-track-fill
              className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] origin-left bg-[#FF521B] pointer-events-none"
            />
            <div
              ref={trackKnobRef}
              data-track-knob
              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[#FF521B] pointer-events-none transition-transform duration-150 ${
                isDraggingTrack
                  ? "w-3.5 h-3.5 scale-125"
                  : "w-2.5 h-2.5 group-hover:scale-150"
              }`}
              style={{ left: "0%" }}
            />
          </div>

          {/* Clickable Project Stage Stops */}
          <ol className="grid grid-cols-7 gap-1 sm:gap-2 m-0 p-0 list-none">
            {ORDERED_PROJECTS.map((project, idx) => {
              const meta = STAGE_META[project.slug] || {};
              const isCurrent = idx === activeIndex;
              return (
                <li key={project.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`w-full text-left solin-mono transition-opacity ${
                      isCurrent ? "opacity-100" : "opacity-45 hover:opacity-85"
                    }`}
                  >
                    <span
                      className="block text-[10px] tracking-[0.06em]"
                      style={{ color: isCurrent ? "#FF521B" : "var(--stage-mu)" }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`block truncate text-[10.5px] sm:text-[11.5px] ${
                        isCurrent ? "font-medium" : ""
                      }`}
                    >
                      {meta.shortName || project.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Slide-Over Case Study Drawer */}
      <SolinCaseSheet
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
