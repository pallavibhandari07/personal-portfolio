import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const FLOATING_LEAVES = [
  // Positioned along generous outer margins & mid-ground so body copy remains completely legible
  { x: "7%", top: "10%", ld: "25s", ldl: "-4s", lx: "34px", r0: "-16deg", r1: "22deg", r2: "-10deg", lo: "0.34", scale: 1.05, tone: "#687259", fd: "6.4s" },
  { x: "14%", top: "28%", ld: "29s", ldl: "-14s", lx: "-28px", r0: "12deg", r1: "-18deg", r2: "14deg", lo: "0.26", scale: 0.86, tone: "#8C877D", fd: "5.8s" },
  { x: "5%", top: "52%", ld: "27s", ldl: "-9s", lx: "38px", r0: "-8deg", r1: "26deg", r2: "-14deg", lo: "0.3", scale: 0.94, tone: "#757D67", fd: "6.9s" },
  { x: "91%", top: "14%", ld: "26s", ldl: "-7s", lx: "-36px", r0: "18deg", r1: "-24deg", r2: "12deg", lo: "0.34", scale: 1.08, tone: "#687259", fd: "6.1s" },
  { x: "84%", top: "36%", ld: "31s", ldl: "-19s", lx: "-22px", r0: "-14deg", r1: "16deg", r2: "-18deg", lo: "0.24", scale: 0.82, tone: "#8C877D", fd: "7.2s" },
  { x: "93%", top: "58%", ld: "24s", ldl: "-3s", lx: "-32px", r0: "10deg", r1: "-22deg", r2: "8deg", lo: "0.28", scale: 0.92, tone: "#6E6A62", fd: "5.5s" },
  { x: "22%", top: "6%", ld: "34s", ldl: "-21s", lx: "44px", r0: "-20deg", r1: "14deg", r2: "-12deg", lo: "0.18", scale: 0.72, tone: "#757D67", fd: "6.8s" },
  { x: "76%", top: "8%", ld: "32s", ldl: "-11s", lx: "-30px", r0: "14deg", r1: "-16deg", r2: "18deg", lo: "0.18", scale: 0.74, tone: "#8C877D", fd: "6.0s" },
];

const LIGHT_MOTES = [
  { x: "10%", top: "24%", md: "16s", mdl: "-2s", mx: "12px", mo: "0.38", r: 2.2 },
  { x: "17%", top: "48%", md: "19s", mdl: "-9s", mx: "-10px", mo: "0.3", r: 1.6 },
  { x: "12%", top: "74%", md: "17s", mdl: "-5s", mx: "14px", mo: "0.34", r: 2.0 },
  { x: "82%", top: "22%", md: "18s", mdl: "-7s", mx: "-14px", mo: "0.36", r: 2.1 },
  { x: "89%", top: "44%", md: "15s", mdl: "-12s", mx: "10px", mo: "0.28", r: 1.7 },
  { x: "85%", top: "68%", md: "20s", mdl: "-4s", mx: "-12px", mo: "0.32", r: 2.0 },
  { x: "28%", top: "18%", md: "21s", mdl: "-15s", mx: "8px", mo: "0.22", r: 1.5 },
  { x: "71%", top: "26%", md: "22s", mdl: "-8s", mx: "-8px", mo: "0.22", r: 1.5 },
];

export function AboutNatureCanvas({ containerRef }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Subtle multi-layer scroll parallax depth
  const farParallaxY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const nearParallaxY = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Layer 1: Soft Botanical Daylight & Atmospheric Wash */}
      <div
        className="sunlight-wash absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(214,204,180,0.34) 0%, rgba(214,204,180,0.12) 44%, transparent 72%)",
        }}
      />
      <div
        className="sunlight-wash absolute bottom-[18%] -left-28 w-[460px] h-[460px] rounded-full"
        style={{
          animationDelay: "-6s",
          background:
            "radial-gradient(circle, rgba(162,174,145,0.18) 0%, rgba(214,204,180,0.08) 48%, transparent 74%)",
        }}
      />

      {/* Layer 2: Distant Sky Birds Gliding Gently Above Heading */}
      <div className="absolute inset-x-0 top-6 h-[240px] sm:h-[290px] overflow-hidden">
        <svg
          viewBox="0 0 1200 220"
          className="w-full h-full block"
          fill="none"
          strokeLinecap="round"
        >
          <g className="bird-flock-a" stroke="var(--ink)" strokeWidth="1" opacity="0.55">
            <g transform="translate(0, 12) scale(0.95)">
              <path className="bird-wing" d="M-7,0 q3.5,-4.4 7,0 q3.5,-4.4 7,0" />
            </g>
            <g transform="translate(22, 22) scale(0.84)">
              <path
                className="bird-wing"
                style={{ animationDelay: "-0.16s" }}
                d="M-7,0 q3.5,-4.4 7,0 q3.5,-4.4 7,0"
              />
            </g>
            <g transform="translate(26, 2) scale(0.78)">
              <path
                className="bird-wing"
                style={{ animationDelay: "-0.28s" }}
                d="M-7,0 q3.5,-4.4 7,0 q3.5,-4.4 7,0"
              />
            </g>
          </g>

          <g className="bird-flock-b" stroke="var(--mu)" strokeWidth="0.9" opacity="0.45">
            <g transform="translate(0, 18) scale(0.82)">
              <path
                className="bird-wing"
                style={{ animationDelay: "-0.21s" }}
                d="M-6,0 q3,-3.8 6,0 q3,-3.8 6,0"
              />
            </g>
            <g transform="translate(-20, 8) scale(0.7)">
              <path
                className="bird-wing"
                style={{ animationDelay: "-0.34s" }}
                d="M-6,0 q3,-3.8 6,0 q3,-3.8 6,0"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Layer 3: Parallax Botanical Branch Silhouettes Anchoring Side Margins */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: farParallaxY }}
        className="hidden md:block absolute inset-0"
      >
        {/* Top-left delicate sprouting twig */}
        <svg
          viewBox="0 0 220 260"
          className="absolute -left-2 top-[15%] w-[160px] lg:w-[200px] h-auto sprig-sway"
          fill="none"
          stroke="#687259"
          strokeOpacity="0.24"
          strokeWidth="1.05"
          strokeLinecap="round"
        >
          <path d="M-8,210 C28,165 62,120 112,68" />
          <path d="M46,144 C70,136 92,138 112,124 C90,118 68,124 46,144 Z" fill="#687259" fillOpacity="0.06" />
          <path d="M78,108 C74,82 82,62 96,48 C100,72 92,92 78,108 Z" fill="#687259" fillOpacity="0.06" />
          <path d="M112,68 C126,56 146,52 162,56 C144,68 128,72 112,68 Z" fill="#687259" fillOpacity="0.08" />
          <path d="M56,138 L92,128 M84,96 L91,62" strokeOpacity="0.16" />
        </svg>

        {/* Mid-right swaying stem silhouette */}
        <svg
          viewBox="0 0 220 280"
          className="absolute -right-2 top-[38%] w-[170px] lg:w-[215px] h-auto sprig-sway"
          style={{ "--sdl": "-3.5s" }}
          fill="none"
          stroke="#6E6A62"
          strokeOpacity="0.22"
          strokeWidth="1.05"
          strokeLinecap="round"
        >
          <path d="M228,235 C182,188 144,142 96,74" />
          <path d="M164,162 C136,154 114,158 96,144 C122,138 144,146 164,162 Z" fill="#687259" fillOpacity="0.05" />
          <path d="M130,118 C134,90 124,68 110,54 C104,80 114,102 130,118 Z" fill="#687259" fillOpacity="0.06" />
          <path d="M96,74 C80,62 64,58 48,62 C64,74 80,78 96,74 Z" fill="#687259" fillOpacity="0.07" />
        </svg>
      </motion.div>

      {/* Layer 4: Drifting New Leaves ("Pallavi") & Soft Sunlit Pollen Motes */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: nearParallaxY }}
        className="absolute inset-0"
      >
        {FLOATING_LEAVES.map((leaf, idx) => (
          <div
            key={idx}
            className="leaf-fall absolute"
            style={{
              left: leaf.x,
              top: leaf.top,
              "--ld": leaf.ld,
              "--ldl": leaf.ldl,
              "--lx": leaf.lx,
              "--r0": leaf.r0,
              "--r1": leaf.r1,
              "--r2": leaf.r2,
              "--lo": leaf.lo,
            }}
          >
            <svg
              width={Math.round(28 * leaf.scale)}
              height={Math.round(36 * leaf.scale)}
              viewBox="0 0 28 36"
              fill="none"
              className="leaf-flutter"
              style={{
                "--fd": leaf.fd,
                "--fdl": `${-idx * 0.9}s`,
              }}
            >
              {/* Crisp botanical leaf blade & central midrib vein */}
              <path
                d="M14,3 C22,9 24,20 14,29 C4,20 6,9 14,3 Z"
                fill={leaf.tone}
                fillOpacity="0.1"
                stroke={leaf.tone}
                strokeWidth="1"
              />
              <path
                d="M14,4 Q14.5,17 14,34 M14,13 L19,10 M14,18 L9,15 M14,22 L18.5,19"
                stroke={leaf.tone}
                strokeOpacity="0.7"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}

        {LIGHT_MOTES.map((mote, idx) => (
          <div
            key={`mote-${idx}`}
            className="mote-float absolute"
            style={{
              left: mote.x,
              top: mote.top,
              "--md": mote.md,
              "--mdl": mote.mdl,
              "--mx": mote.mx,
              "--mo": mote.mo,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" fill="#C9BD99" fillOpacity="0.22" />
              <circle cx="7" cy="7" r={mote.r} fill="#8C877D" fillOpacity="0.55" />
            </svg>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
