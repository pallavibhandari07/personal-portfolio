import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SOCIAL_LINKS } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";

const SHORE_REEDS = [
  { d: "M1282,319 C1282,282 1285,250 1287,252", dl: "-0.8s" },
  { d: "M981,318 C981,288 984,262 986,263 M982,292 q-5,-7 -13,-17", dl: "-3.3s" },
  { d: "M936,326 C936,289 931,255 927,254 M935,305 q5,-12 12,-9", dl: "-2.1s" },
  { d: "M898,330 C898,284 895,244 892,245 M897,292 q5,-10 11,-10", dl: "-0.4s" },
  { d: "M1249,318 C1249,272 1245,232 1242,228", dl: "-1.1s" },
  { d: "M1204,331 C1204,300 1209,272 1214,270", dl: "-3.8s" },
  { d: "M1101,319 C1100,256 1087,198 1076,216 M1076,216 q-4,2 -7,6", dl: "-1.7s" },
  { d: "M1055,329 C1056,256 1067,188 1078,194 M1078,194 q4,2 8,8", dl: "-2.5s" },
  { d: "M1371,320 C1369,250 1354,186 1340,206", dl: "-1.9s" },
  { d: "M1387,329 C1388,292 1393,260 1397,259", dl: "-0.1s" },
];

export function FinalShoreScene() {
  const containerRef = useRef(null);
  const boatRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });
  const horizonY = useTransform(scrollYProgress, [0, 1], [18, 0]);

  useEffect(() => {
    const boatEl = boatRef.current;
    if (!boatEl) return;

    if (prefersReducedMotion) {
      boatEl.setAttribute("transform", "translate(540, 268) rotate(-0.6)");
      return;
    }

    let rafId = 0;
    const cycleMs = 54000;
    const startOffset = 0.22 * cycleMs;
    const t0 = performance.now() - startOffset;

    const tick = (now) => {
      const elapsed = (now - t0) % cycleMs;
      const progress = elapsed / cycleMs;
      const x = -80 + progress * 1600;
      const waveY = Math.sin(progress * Math.PI * 2) * 5 + Math.sin(now * 0.0017) * 1.8;
      const y = 268 + waveY;
      const tilt = Math.cos(now * 0.0014) * 1.25;

      boatEl.setAttribute(
        "transform",
        `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${tilt.toFixed(2)})`
      );
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
      className="shore relative z-10"
    >
      <motion.svg
        style={prefersReducedMotion ? undefined : { y: horizonY }}
        aria-hidden="true"
        viewBox="0 0 1440 340"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <radialGradient id="twilightMoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8C877D" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#A39E92" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#EAE5D9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Twilight Moon, Ambient Glow & Evening Stars */}
        <g transform="translate(1140, 74)">
          <circle cx="0" cy="0" r="68" fill="url(#twilightMoonGlow)" />
          <circle
            cx="0"
            cy="0"
            r="34"
            stroke="var(--mu)"
            strokeOpacity="0.28"
            strokeWidth="0.85"
            strokeDasharray="1.5 7"
            className="moon-halo"
          />
          <circle
            cx="0"
            cy="0"
            r="17"
            fill="#F2EFE6"
            stroke="var(--ink)"
            strokeOpacity="0.45"
            strokeWidth="0.95"
          />
          <circle cx="6" cy="-3" r="14.5" fill="#E6E0D3" fillOpacity="0.82" />
        </g>

        <g fill="var(--ink)" opacity="0.35">
          <circle cx="240" cy="52" r="1.1" className="star-twinkle" />
          <circle cx="520" cy="38" r="0.9" />
          <circle cx="790" cy="58" r="1.0" className="star-twinkle" />
          <circle cx="965" cy="44" r="0.85" />
          <circle cx="1310" cy="64" r="1.0" className="star-twinkle" />
        </g>

        {/* Soft Drifting Dusk Clouds */}
        <g strokeLinecap="round" opacity="0.5">
          <g className="cloud-drift-1">
            <path
              d="M 140 94 C 176 83, 224 86, 256 93 C 288 85, 330 88, 358 95"
              stroke="var(--mu)"
              strokeOpacity="0.45"
              strokeWidth="0.95"
            />
            <path
              d="M 168 102 C 228 97, 290 98, 344 103"
              stroke="var(--mid)"
              strokeOpacity="0.35"
              strokeWidth="0.8"
              strokeDasharray="16 8"
            />
          </g>
          <g className="cloud-drift-2">
            <path
              d="M 740 82 C 782 72, 828 76, 864 83 C 892 75, 934 79, 962 86"
              stroke="var(--mu)"
              strokeOpacity="0.4"
              strokeWidth="0.9"
            />
          </g>
        </g>

        {/* Twilight Birds Flying Toward the Evening Horizon */}
        <g className="bird-flock-b" stroke="var(--ink)" strokeWidth="0.95" opacity="0.48">
          <g transform="translate(0, 48) scale(0.9)">
            <path className="bird-wing" d="M-7,0 q3.5,-4 7,0 q3.5,-4 7,0" />
          </g>
          <g transform="translate(-22, 38) scale(0.76)">
            <path
              className="bird-wing"
              style={{ animationDelay: "-0.22s" }}
              d="M-7,0 q3.5,-4 7,0 q3.5,-4 7,0"
            />
          </g>
          <g transform="translate(-40, 56) scale(0.68)">
            <path
              className="bird-wing"
              style={{ animationDelay: "-0.34s" }}
              d="M-7,0 q3.5,-4 7,0 q3.5,-4 7,0"
            />
          </g>
        </g>

        {/* Distant Evening Shoreline Ridges */}
        <path
          d="M0 198 Q 280 164 620 190 T 1220 172 T 1440 194"
          stroke="var(--mu)"
          strokeOpacity="0.35"
          strokeWidth="0.95"
        />
        <path
          d="M0 214 Q 360 206 740 216 T 1440 212"
          stroke="var(--mid)"
          strokeOpacity="0.48"
          strokeWidth="0.9"
        />

        {/* Moonlight Reflection Shimmer Below Moon */}
        <g stroke="var(--mu)" strokeOpacity="0.38" strokeWidth="0.9" className="star-twinkle">
          <line x1="1126" y1="234" x2="1154" y2="234" />
          <line x1="1118" y1="250" x2="1162" y2="250" strokeOpacity="0.3" />
          <line x1="1128" y1="266" x2="1152" y2="266" strokeOpacity="0.22" />
        </g>

        {/* Soft Glowing Twilight Motes Hovering Over the Water */}
        <g className="pointer-events-none">
          <g className="mote-float" style={{ "--md": "14s", "--mdl": "-2s", "--mx": "10px", "--mo": "0.42" }}>
            <circle cx="420" cy="212" r="2" fill="var(--mu)" fillOpacity="0.45" />
          </g>
          <g className="mote-float" style={{ "--md": "17s", "--mdl": "-7s", "--mx": "-12px", "--mo": "0.35" }}>
            <circle cx="810" cy="224" r="1.8" fill="var(--ink)" fillOpacity="0.32" />
          </g>
        </g>

        {/* Multi-Layered Animated River Currents */}
        <g stroke="var(--mid)">
          <path
            className="river-flow-slow"
            d="M-80,238 q90,-2 180,0 t360,0 t360,0 t360,0 t360,0"
            strokeWidth="0.85"
            strokeDasharray="36 28 8 28"
            opacity="0.48"
          />
          <path
            className="river-flow-mid"
            d="M-40,262 q110,-2 220,0 t440,0 t440,0 t440,0"
            strokeWidth="0.9"
            strokeDasharray="48 34 6 34"
            opacity="0.54"
          />
          <path
            className="river-flow-fast"
            d="M-100,288 q80,-1.8 160,0 t320,0 t320,0 t320,0 t320,0"
            strokeWidth="0.8"
            strokeDasharray="28 38 4 38"
            opacity="0.48"
          />
          <path
            className="river-flow-slow"
            d="M-60,312 q100,-1.6 200,0 t400,0 t400,0 t400,0"
            strokeWidth="0.75"
            strokeDasharray="22 26 4 26"
            opacity="0.4"
          />
        </g>

        {/* Animated Sailing Boat Drifting Across the Evening River */}
        <g ref={boatRef} className="shore-sailing-boat" transform="translate(540, 268)" opacity="0.85">
          {/* Wake ripples trailing behind boat */}
          <path
            d="M -20 3 C -42 5 -66 5 -88 3"
            stroke="var(--mu)"
            strokeOpacity="0.4"
            strokeWidth="0.85"
            strokeDasharray="6 6 2 8"
            className="river-flow-fast"
          />
          <path
            d="M -28 -1 Q 0 6 30 -2 Q 16 4 -18 4 Z"
            fill="#EDE7D8"
            stroke="var(--ink)"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <path
            d="M -7 -1 Q -2 -11 5 -10 Q 9 -9 10 -1"
            fill="#EDE7D8"
            stroke="var(--ink)"
            strokeWidth="0.95"
          />
          {/* Bow lantern glow */}
          <line x1="20" y1="-2" x2="22" y2="-11" stroke="var(--ink)" strokeWidth="0.85" />
          <circle cx="22" cy="-12" r="5" fill="var(--ink)" fillOpacity="0.14" className="lantern-breathe" />
          <circle cx="22" cy="-12" r="1.4" fill="var(--ink)" />
        </g>

        {/* Quiet Moored Lantern Boat on the Near Left Bank (mailto interaction preserved) */}
        <g transform="translate(220, 286) scale(0.95)" opacity="0.9">
          <g className="moored-bob">
            <a
              className="boat-mail outline-none"
              href={SOCIAL_LINKS.email}
              tabIndex={-1}
            >
              <rect x="-54" y="-42" width="110" height="56" fill="transparent" />
              <text className="boat-note" x="0" y="-44" textAnchor="middle">
                write to me
              </text>
              <path
                d="M-34,-3 Q0,7 34,-4 L30,-3 L-2,-2.5 V-11 L0,-11 Q-10,-15 -20,-11 L-18,-11 V-2.2 L-30,-2 Z"
                fill="#EAE4D5"
                stroke="none"
              />
              <path
                d="M-34,-3 Q0,7 34,-4 M-30,-2 L30,-3 M-18,-2 v-9 h16 v9 M-20,-11 q10,-4 20,0"
                stroke="var(--ink)"
                strokeWidth="0.95"
              />
              <path d="M8,-3 L36,-24" stroke="var(--ink)" strokeWidth="0.9" />
              <path
                d="M-30,-2 L-32.5,-27 M-32.3,-25 L-41,-26.2 M-32.6,-22 L-36,-25.6"
                stroke="var(--ink)"
                strokeWidth="0.9"
              />
              <g transform="translate(-40.6, -26)">
                <g className="lantern-swing">
                  <path d="M0,0 v2.6" stroke="var(--ink)" strokeWidth="0.7" />
                  <path d="M-2.2,2.6 h4.4 M-2.2,10 h4.4" stroke="var(--ink)" strokeWidth="0.8" />
                  <rect
                    x="-2.4"
                    y="2.6"
                    width="4.8"
                    height="7.4"
                    rx="1.8"
                    fill="#F2EFE6"
                    stroke="var(--ink)"
                    strokeWidth="0.8"
                  />
                  <circle
                    cx="0"
                    cy="6.3"
                    r="5.5"
                    fill="var(--ink)"
                    fillOpacity="0.14"
                    className="lantern-breathe"
                  />
                </g>
              </g>
            </a>
          </g>
        </g>

        {/* Swaying Shoreline Reeds (right bank) */}
        <g stroke="var(--ink)" strokeWidth="0.75" opacity="0.76">
          <path d="M850,316 h84 M844,320 h53" />
          {SHORE_REEDS.map((reed, i) => (
            <g key={i} className="reed-sway" style={{ animationDelay: reed.dl }}>
              <path d={reed.d} />
            </g>
          ))}
        </g>
      </motion.svg>
    </motion.div>
  );
}
