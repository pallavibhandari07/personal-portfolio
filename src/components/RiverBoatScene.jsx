import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const ORBITAL_NODES = [
  { id: "web-node", label: "Web Apps", cx: 260, cy: 175, target: "#web" },
  { id: "ai-node", label: "AI & RAG", cx: 560, cy: 118, target: "#ai" },
  { id: "skills-node", label: "Skills", cx: 880, cy: 152, target: "#about" },
  { id: "edu-node", label: "Education", cx: 1120, cy: 128, target: "#about" },
];

const STARS = [
  { cx: 120, cy: 42, r: 1.0, twinkle: true },
  { cx: 290, cy: 26, r: 0.85, twinkle: false },
  { cx: 430, cy: 58, r: 1.1, twinkle: true },
  { cx: 615, cy: 36, r: 0.9, twinkle: false },
  { cx: 790, cy: 52, r: 1.15, twinkle: true },
  { cx: 970, cy: 29, r: 0.85, twinkle: false },
  { cx: 1095, cy: 62, r: 1.0, twinkle: true },
  { cx: 1385, cy: 44, r: 0.9, twinkle: false },
  { cx: 1412, cy: 96, r: 0.85, twinkle: true },
];

export function RiverBoatScene() {
  const prefersReducedMotion = useReducedMotion();
  const boatGroupRef = useRef(null);

  useEffect(() => {
    const boatEl = boatGroupRef.current;
    if (!boatEl) return;

    if (prefersReducedMotion) {
      boatEl.setAttribute("transform", "translate(680, 268) rotate(-0.8)");
      return;
    }

    let rafId = 0;
    const cycleMs = 48000;
    const startOffset = 0.27 * cycleMs;
    const t0 = performance.now() - startOffset;

    const tick = (now) => {
      const elapsed = (now - t0) % cycleMs;
      const progress = elapsed / cycleMs;
      const x = -90 + progress * 1620;

      const riverCurve = Math.sin(progress * Math.PI * 2) * 8;
      const waveBob = Math.sin(now * 0.0018) * 2.2;
      const y = 268 + riverCurve + waveBob;
      const pitch = Math.cos(now * 0.0015) * 1.4;

      boatEl.setAttribute(
        "transform",
        `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${pitch.toFixed(2)})`
      );
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <div className="relative flex-1 min-h-[210px] sm:min-h-[280px] flex items-end min-w-0 overflow-hidden">
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-full max-h-[38vh] sm:max-h-[45vh] block select-none"
        role="img"
        aria-label="Animated night sky with drifting clouds, crescent moon, flowing river, and sailing skiff"
      >
        <defs>
          <radialGradient id="moonWash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EFEADF" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#EFEADF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#161511" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Night-Sky Stars */}
        <g fill="#EFEADF">
          {STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              opacity={star.twinkle ? undefined : 0.45}
              className={star.twinkle ? "star-twinkle" : undefined}
            />
          ))}
        </g>

        {/* Illustrated Moon & Breathing Halos (#orb inspired by siman.li) */}
        <a
          href="#web"
          aria-label="Moonlight night sky — explore selected work"
          className="group/orb outline-none"
        >
          <g transform="translate(1288, 62)">
            <circle cx="0" cy="0" r="64" fill="url(#moonWash)" />
            <circle
              cx="0"
              cy="0"
              r="34"
              fill="none"
              stroke="#EFEADF"
              strokeOpacity="0.22"
              strokeWidth="0.9"
              strokeDasharray="1.5 7"
              className="moon-halo"
            />
            <circle
              cx="0"
              cy="0"
              r="26"
              fill="none"
              stroke="#A39E92"
              strokeOpacity="0.3"
              strokeWidth="0.8"
              strokeDasharray="0.1 6"
              className="moon-halo"
              style={{ animationDelay: "-3.2s" }}
            />
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="#EFEADF"
              fillOpacity="0.92"
              stroke="#EFEADF"
              strokeWidth="1"
            />
            {/* Lunar crescent shadow carve */}
            <circle cx="6.5" cy="-3.5" r="16" fill="#161511" />
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="none"
              stroke="#EFEADF"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <text
              x="0"
              y="50"
              textAnchor="middle"
              fill="#A39E92"
              className="font-mono text-[10px] tracking-[0.12em] uppercase opacity-0 group-hover/orb:opacity-85 transition-opacity duration-500"
            >
              moonlit channel
            </text>
          </g>
        </a>

        {/* Atmospheric Drifting Cloud Layers & Mist Ribbons */}
        <g
          fill="none"
          strokeLinecap="round"
          className="pointer-events-none"
        >
          {/* High cloud band drifting slowly right */}
          <g className="cloud-drift-1">
            <path
              d="M 160 88 C 192 78, 232 82, 260 88 C 288 79, 326 83, 350 90"
              stroke="#EFEADF"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
            <path
              d="M 185 95 C 235 91, 290 92, 338 96"
              stroke="#A39E92"
              strokeOpacity="0.22"
              strokeWidth="0.85"
              strokeDasharray="18 8 4 8"
            />
            <path
              d="M 680 68 C 718 58, 764 60, 796 68 C 824 61, 868 64, 892 70"
              stroke="#EFEADF"
              strokeOpacity="0.2"
              strokeWidth="0.95"
            />
            <path
              d="M 706 76 C 760 72, 824 73, 872 77"
              stroke="#7A756B"
              strokeOpacity="0.28"
              strokeWidth="0.8"
            />
          </g>

          {/* Mid-altitude cloud wisps drifting slowly left */}
          <g className="cloud-drift-2">
            <path
              d="M 410 106 C 446 96, 488 99, 520 105 C 546 100, 578 102, 602 108"
              stroke="#B4AEA1"
              strokeOpacity="0.25"
              strokeWidth="0.9"
            />
            <path
              d="M 1020 92 C 1062 82, 1106 86, 1142 93 C 1170 86, 1210 89, 1236 96"
              stroke="#EFEADF"
              strokeOpacity="0.22"
              strokeWidth="0.95"
            />
            <path
              d="M 1044 100 C 1102 96, 1168 97, 1216 101"
              stroke="#7A756B"
              strokeOpacity="0.28"
              strokeWidth="0.8"
              strokeDasharray="12 10"
            />
          </g>

          {/* Soft atmospheric mist hovering above far mountain shore */}
          <g className="cloud-drift-3">
            <path
              d="M 60 186 Q 210 176 370 184 M 590 172 Q 740 163 910 172 M 1120 182 Q 1265 174 1400 184"
              stroke="#A39E92"
              strokeOpacity="0.26"
              strokeWidth="1.15"
              strokeDasharray="36 24 8 24"
            />
          </g>
        </g>

        {/* Subtle High Sky Birds Gliding */}
        <g
          className="bird-glide"
          fill="none"
          stroke="#A39E92"
          strokeWidth="1"
          strokeLinecap="round"
        >
          <path d="M 0 64 Q 7 58 14 63 Q 21 58 28 64" />
          <path d="M 38 74 Q 44 69 50 73 Q 56 69 62 74" strokeOpacity="0.7" />
        </g>

        {/* Distant Ink Ridge & Far River Shore */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M0 218 Q 220 176 460 206 T 980 184 T 1440 212"
            stroke="#EFEADF"
            strokeOpacity="0.32"
            strokeWidth="1.05"
          />
          <path
            d="M390 214 Q 670 112 950 202"
            stroke="#EFEADF"
            strokeOpacity="0.4"
            strokeWidth="1.05"
          />
          <path
            d="M450 212 Q 670 148 890 205"
            stroke="#7A756B"
            strokeOpacity="0.5"
            strokeWidth="0.95"
            strokeDasharray="0.1 5"
          />

          {/* Orbital Constellation Connecting Navigation Nodes */}
          <path
            d="M120 200 C 310 128, 540 96, 880 152 C 1030 174, 1140 120, 1270 148"
            stroke="#A39E92"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="0.1 8"
            className="drift-slow"
          />
        </g>

        {/* River Bank, Moonlight Reflections & Multi-Current Flow */}
        <g fill="none" strokeLinecap="round">
          {/* Upper Riverbank Edge */}
          <path
            d="M0 236 Q 340 226 720 238 T 1440 232"
            stroke="#B4AEA1"
            strokeOpacity="0.5"
            strokeWidth="1"
          />

          {/* Shimmering moon reflection dashes below the crescent moon */}
          <g stroke="#EFEADF" strokeOpacity="0.28" strokeWidth="0.9" className="star-twinkle">
            <line x1="1276" y1="252" x2="1300" y2="252" />
            <line x1="1268" y1="266" x2="1306" y2="266" strokeOpacity="0.22" />
            <line x1="1278" y1="280" x2="1298" y2="280" strokeOpacity="0.18" />
          </g>

          {/* Flowing River Ripples */}
          <path
            d="M-60 256 Q 180 249 420 256 T 900 256 T 1380 256 T 1560 256"
            stroke="#A39E92"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="18 16 4 16"
            className="river-flow-slow"
          />
          <path
            d="M-40 274 Q 210 268 460 274 T 960 274 T 1460 274"
            stroke="#EFEADF"
            strokeOpacity="0.32"
            strokeWidth="0.95"
            strokeDasharray="24 20 3 20"
            className="river-flow-mid"
          />
          <path
            d="M-80 294 Q 160 288 400 294 T 880 294 T 1360 294 T 1540 294"
            stroke="#B4AEA1"
            strokeOpacity="0.42"
            strokeWidth="1"
            strokeDasharray="14 14 2 14"
            className="river-flow-fast"
          />
          <path
            d="M-30 314 Q 260 308 550 314 T 1130 314 T 1520 314"
            stroke="#7A756B"
            strokeOpacity="0.55"
            strokeWidth="0.95"
            strokeDasharray="28 18 6 18"
            className="river-flow-slow"
          />
          <path
            d="M20 336 Q 300 330 580 336 T 1140 336 T 1480 336"
            stroke="#7A756B"
            strokeOpacity="0.42"
            strokeWidth="0.9"
            strokeDasharray="12 22 2 22"
            className="river-flow-mid"
          />
        </g>

        {/* Moving Monochrome Boat + Wake + Soft Lantern Glow */}
        <g
          ref={boatGroupRef}
          transform="translate(420, 268)"
          className="group/boat cursor-default"
        >
          <path
            d="M -22 3 C -44 5 -68 6 -92 4"
            fill="none"
            stroke="#EFEADF"
            strokeOpacity="0.32"
            strokeWidth="0.9"
            strokeDasharray="6 6 2 8"
            className="river-flow-fast"
          />
          <path
            d="M -28 8 C -54 11 -84 12 -114 9"
            fill="none"
            stroke="#A39E92"
            strokeOpacity="0.25"
            strokeWidth="0.85"
            strokeDasharray="4 10"
            className="river-flow-mid"
          />
          <path
            d="M -18 7 Q 4 10 26 7"
            fill="none"
            stroke="#A39E92"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />
          <path
            d="M -28 -1 Q 0 6 31 -2 Q 17 4 -19 4 Z"
            fill="#161511"
            stroke="#EFEADF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M -7 -1 Q -2 -12 5 -11 Q 9 -10 10 -1"
            fill="#161511"
            stroke="#EFEADF"
            strokeWidth="1.05"
          />
          <circle cx="-13" cy="-5" r="2" fill="#EFEADF" fillOpacity="0.8" />
          <line
            x1="-14"
            y1="-3"
            x2="-19"
            y2="4"
            stroke="#B4AEA1"
            strokeWidth="0.95"
          />
          <line
            x1="21"
            y1="-2"
            x2="23"
            y2="-12"
            stroke="#EFEADF"
            strokeWidth="0.95"
          />
          <circle
            cx="23"
            cy="-13"
            r="6"
            fill="#EFEADF"
            fillOpacity="0.16"
            className="lantern-breathe"
          />
          <circle cx="23" cy="-13" r="1.5" fill="#EFEADF" />
          <text
            x="2"
            y="22"
            textAnchor="middle"
            fill="#A39E92"
            className="font-mono text-[10px] tracking-[0.08em] opacity-0 group-hover/boat:opacity-80 transition-opacity duration-500"
          >
            navigating ideas
          </text>
        </g>

        {/* Swaying Near-Bank Reeds */}
        <g
          fill="none"
          stroke="#7A756B"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        >
          <g className="reed-sway">
            <path d="M 88 358 Q 84 316 93 292" />
            <path d="M 98 358 Q 97 322 106 300" />
            <path d="M 108 358 Q 112 328 118 310" />
          </g>
          <g className="reed-sway" style={{ animationDelay: "-2.2s" }}>
            <path d="M 1340 358 Q 1335 320 1344 294" />
            <path d="M 1352 358 Q 1354 326 1362 304" />
          </g>
        </g>

        {/* Interactive Constellation Navigation Nodes */}
        {ORBITAL_NODES.map((node) => (
          <a
            key={node.id}
            href={node.target}
            aria-label={`Jump to ${node.label}`}
            className="group outline-none"
          >
            <circle cx={node.cx} cy={node.cy} r="24" fill="transparent" />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="9"
              fill="#161511"
              stroke="#A39E92"
              strokeWidth="1"
              strokeDasharray="0.1 3.2"
              className="transition-all duration-300 group-hover:stroke-[#EFEADF] group-hover:r-[12]"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="3.2"
              fill="#EFEADF"
              className="transition-transform duration-300 group-hover:scale-125"
            />
            <text
              x={node.cx}
              y={node.cy - 18}
              textAnchor="middle"
              fill="#EFEADF"
              className="font-mono text-[11px] tracking-[0.08em] uppercase opacity-70 group-hover:opacity-100 transition-opacity"
            >
              {node.label}
            </text>
          </a>
        ))}
      </svg>
    </div>
  );
}
