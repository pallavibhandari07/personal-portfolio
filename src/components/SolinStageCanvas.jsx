// Pure visual stage primitives animated continuously by GSAP ScrollTrigger in Projects.jsx

function DotStipplePattern({ id, dotColor }) {
  return (
    <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse">
      <circle cx="1.8" cy="1.8" r="0.95" fill={dotColor} opacity="0.7" />
      <circle cx="4.8" cy="4.6" r="0.75" fill={dotColor} opacity="0.45" />
    </pattern>
  );
}

function SculptureArt({ project, theme }) {
  const isLight = theme.isLight;
  const ink = isLight ? "#121213" : "#F3F3F0";
  const subInk = isLight ? "#525257" : "#A2A2A8";
  const accent = "#FF521B";
  const patternId = `dot-fill-${project.id}-${isLight ? "l" : "d"}`;

  if (project.previewType === "image" && project.image) {
    return (
      <div className="relative w-[min(360px,78vw)] sm:w-[390px] mx-auto select-none">
        {/* Wireframe Halftone Backing Card */}
        <svg
          viewBox="0 0 420 230"
          className="w-full h-auto block"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <DotStipplePattern id={patternId} dotColor={ink} />
          </defs>
          {/* Floating Vector Index Connection Arcs */}
          <path
            d="M 40 165 C 95 60, 320 55, 382 150"
            stroke={subInk}
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle cx="72" cy="112" r="4" fill={accent} />
          <circle cx="348" cy="108" r="4" fill={accent} />
          <rect
            x="28"
            y="14"
            width="364"
            height="200"
            rx="8"
            fill={`url(#${patternId})`}
            stroke={ink}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </svg>

        {/* Crisp Integrated Screenshot Floating Inside Stage */}
        <div
          className="absolute inset-x-7 top-6 rounded-[6px] overflow-hidden shadow-[0_24px_55px_-12px_rgba(0,0,0,0.45)] border"
          style={{
            borderColor: isLight ? "rgba(18,18,19,0.22)" : "rgba(255,255,255,0.22)",
            backgroundColor: "#11100C",
          }}
        >
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            className="w-full h-auto max-h-[168px] object-contain block mx-auto"
          />
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-[min(340px,76vw)] sm:w-[380px] h-auto block mx-auto select-none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <DotStipplePattern id={patternId} dotColor={ink} />
      </defs>

      {project.previewType === "venue" && (
        <g>
          {/* Architectural Auditorium & Scheduling Blocks */}
          <rect x="64" y="28" width="292" height="176" rx="4" stroke={ink} strokeOpacity="0.4" strokeWidth="1.1" />
          <rect x="78" y="42" width="128" height="70" fill={`url(#${patternId})`} stroke={ink} strokeWidth="1.2" />
          <rect x="220" y="42" width="122" height="70" fill={`url(#${patternId})`} stroke={ink} strokeWidth="1.2" />
          <rect x="78" y="126" width="264" height="62" stroke={ink} strokeOpacity="0.7" strokeWidth="1.1" />
          <line x1="78" y1="157" x2="342" y2="157" stroke={subInk} strokeOpacity="0.5" strokeDasharray="3 4" />
          <circle cx="192" cy="76" r="5" fill={accent} />
          <circle cx="324" cy="142" r="4.5" fill={accent} />
          <circle cx="102" cy="172" r="4.5" fill={ink} />
        </g>
      )}

      {project.previewType === "showtime" && (
        <g>
          {/* Stacked TV Show Frames with Halftone Fill */}
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(${54 + idx * 108}, ${48 - idx * 8})`}>
              <rect
                width="92"
                height="132"
                rx="4"
                fill={idx === 1 ? `url(#${patternId})` : "transparent"}
                stroke={ink}
                strokeWidth="1.2"
              />
              <rect x="10" y="12" width="72" height="76" stroke={subInk} strokeOpacity="0.5" strokeWidth="0.9" />
              <line x1="10" y1="104" x2="66" y2="104" stroke={ink} strokeWidth="1.2" />
              <circle cx="74" cy="104" r="3.5" fill={idx === 1 ? accent : ink} />
            </g>
          ))}
        </g>
      )}

      {project.previewType === "qrcode" && (
        <g transform="translate(120, 26)">
          {/* Dotted Isometric Matrix Sculpture */}
          <rect x="0" y="0" width="180" height="180" rx="6" stroke={ink} strokeOpacity="0.45" strokeWidth="1.2" fill={`url(#${patternId})`} />
          <rect x="16" y="16" width="44" height="44" stroke={ink} strokeWidth="2.2" fill={isLight ? "#EAEAE6" : "#0C0C0D"} />
          <rect x="28" y="28" width="20" height="20" fill={accent} />
          <rect x="120" y="16" width="44" height="44" stroke={ink} strokeWidth="2.2" fill={isLight ? "#EAEAE6" : "#0C0C0D"} />
          <rect x="132" y="28" width="20" height="20" fill={ink} />
          <rect x="16" y="120" width="44" height="44" stroke={ink} strokeWidth="2.2" fill={isLight ? "#EAEAE6" : "#0C0C0D"} />
          <rect x="28" y="132" width="20" height="20" fill={ink} />
          <rect x="78" y="78" width="24" height="24" fill={accent} />
        </g>
      )}

      {(project.previewType === "crm" || project.previewType === "crm360") && (
        <g>
          {/* Modular Layered Auth + Pipeline Bars */}
          <rect x="72" y="34" width="276" height="164" rx="5" stroke={ink} strokeOpacity="0.4" strokeWidth="1.1" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(92, ${54 + row * 34})`}>
              <rect width={196 - row * 24} height="18" rx="3" fill={`url(#${patternId})`} stroke={ink} strokeWidth="1" />
              <circle cx={216 - row * 24} cy="9" r="4" fill={row === 1 ? accent : ink} />
            </g>
          ))}
        </g>
      )}

      {(project.previewType === "gita" || project.previewType === "scripture") && (
        <g>
          {/* Overlapping Text Chunks + Cosine Retrieval Nodes */}
          <rect x="70" y="42" width="136" height="150" rx="4" fill={`url(#${patternId})`} stroke={ink} strokeWidth="1.2" />
          <rect x="214" y="42" width="136" height="150" rx="4" stroke={ink} strokeWidth="1.2" />
          <path d="M 150 96 C 190 62, 230 62, 268 96" stroke={accent} strokeWidth="1.4" strokeDasharray="3 4" />
          <path d="M 150 132 C 190 154, 230 154, 268 132" stroke={ink} strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="150" cy="96" r="4.5" fill={accent} />
          <circle cx="268" cy="96" r="4.5" fill={accent} />
        </g>
      )}

      {project.previewType === "tutor" && (
        <g>
          {/* Dual Pane Study & Code Tutor Schematic */}
          <rect x="54" y="32" width="312" height="168" rx="6" stroke={ink} strokeWidth="1.2" />
          <line x1="162" y1="32" x2="162" y2="200" stroke={ink} strokeOpacity="0.4" strokeWidth="1" />
          <rect x="70" y="54" width="76" height="22" rx="3" fill={accent} />
          <rect x="70" y="88" width="76" height="22" rx="3" fill={`url(#${patternId})`} stroke={ink} strokeWidth="1" />
          <rect x="70" y="122" width="76" height="22" rx="3" stroke={ink} strokeOpacity="0.6" strokeWidth="1" />
          <rect x="180" y="54" width="166" height="122" rx="4" fill={`url(#${patternId})`} stroke={subInk} strokeWidth="1" />
          <circle cx="328" cy="72" r="4.5" fill={accent} />
        </g>
      )}
    </svg>
  );
}

const CHIP_LAYOUTS = [
  { top: "-2%", left: "-4%", r: "-7deg", d: "4.6s", dl: "0s" },
  { top: "2%", right: "-4%", r: "6deg", d: "5.1s", dl: "-1.3s" },
  { bottom: "36%", left: "-8%", r: "5deg", d: "4.3s", dl: "-2.1s" },
  { bottom: "34%", right: "-8%", r: "-5deg", d: "4.9s", dl: "-0.7s" },
];

export function WireframeCorridorRoom() {
  return (
    <svg
      data-corridor-svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none select-none will-change-transform"
      fill="none"
      aria-hidden="true"
    >
      <g
        data-corridor-grid
        stroke="var(--stage-wire, rgba(18, 18, 19, 0.08))"
        strokeWidth="1"
      >
        {/* Back architectural room wall rectangle */}
        <rect x="330" y="165" width="780" height="470" />
        <rect x="420" y="218" width="600" height="364" strokeOpacity="0.65" />
        {/* Converging 3D perspective lines */}
        <line x1="0" y1="0" x2="330" y2="165" />
        <line x1="1440" y1="0" x2="1110" y2="165" />
        <line x1="0" y1="900" x2="330" y2="635" />
        <line x1="1440" y1="900" x2="1110" y2="635" />
        <line x1="360" y1="0" x2="486" y2="165" />
        <line x1="720" y1="0" x2="720" y2="165" />
        <line x1="1080" y1="0" x2="954" y2="165" />
        <line x1="360" y1="900" x2="486" y2="635" />
        <line x1="720" y1="900" x2="720" y2="635" />
        <line x1="1080" y1="900" x2="954" y2="635" />
        {/* Horizontal grid crossbars */}
        <line x1="180" y1="90" x2="1260" y2="90" />
        <line x1="120" y1="765" x2="1320" y2="765" />
        <line x1="330" y1="400" x2="1110" y2="400" strokeOpacity="0.55" />
        <line x1="720" y1="165" x2="720" y2="635" strokeOpacity="0.55" />
      </g>
    </svg>
  );
}

export function SolinStageExhibit({
  project,
  theme,
  stageTag,
  index,
  variant = "desktop",
}) {
  const discFill = theme.isLight ? "#DFDFDA" : "#17181B";
  const discRim = theme.isLight ? "#C8C8C1" : "#27292E";
  const discText = theme.isLight ? "#141416" : "#EFEFF2";
  const discShadow = theme.isLight ? "rgba(18,18,19,0.22)" : "rgba(0,0,0,0.6)";
  const chips = project.techStack.slice(0, 4);
  const keyPrefix = `${variant}-${index}`;

  return (
    <div
      data-stage-exhibit={keyPrefix}
      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none will-change-transform"
    >
      <div className="relative w-[min(640px,90vw)] lg:w-[min(560px,44vw)] flex flex-col items-center justify-center">
        {/* Floating Orbiting Tech Chip Pills */}
        <div
          data-stage-chips={keyPrefix}
          className="hidden sm:block absolute inset-0 z-30 pointer-events-none will-change-transform"
        >
          {chips.map((tech, idx) => {
            const pos = CHIP_LAYOUTS[idx];
            return (
              <div
                key={tech}
                className="solin-chip-float absolute px-2.5 py-1 rounded-[3px] border text-[11px] font-medium tracking-[0.04em] shadow-lg"
                style={{
                  top: pos.top,
                  bottom: pos.bottom,
                  left: pos.left,
                  right: pos.right,
                  "--r": pos.r,
                  "--d": pos.d,
                  "--dl": pos.dl,
                  fontFamily: "var(--solin-mono)",
                  backgroundColor: theme.isLight ? "#141416" : "#F3F3F0",
                  color: theme.isLight ? "#F3F3F0" : "#121213",
                  borderColor: theme.isLight
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(0,0,0,0.2)",
                }}
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF521B] mr-1.5 align-middle" />
                {tech}
              </div>
            );
          })}
        </div>

        {/* Central Dotted Sculpture / Integrated Screenshot */}
        <div
          data-stage-art={keyPrefix}
          className="relative z-20 -mb-6 sm:-mb-8 will-change-transform"
        >
          <SculptureArt project={project} theme={theme} />
        </div>

        {/* 3D Elliptical Pedestal Turntable Platter with Condensed Display Name */}
        <div
          data-stage-platter={keyPrefix}
          className="relative z-10 w-full flex flex-col items-center will-change-transform"
        >
          <svg
            viewBox="0 0 640 130"
            className="w-full h-auto block"
            aria-hidden="true"
          >
            <ellipse cx="320" cy="74" rx="292" ry="44" fill={discShadow} opacity="0.28" />
            <path
              d="M 28 58 A 292 42 0 0 0 612 58 L 612 72 A 292 42 0 0 1 28 72 Z"
              fill={discRim}
            />
            <ellipse
              cx="320"
              cy="58"
              rx="292"
              ry="42"
              fill={discFill}
              stroke={theme.isLight ? "rgba(18,18,19,0.22)" : "rgba(255,255,255,0.2)"}
              strokeWidth="1"
            />
            <ellipse
              cx="320"
              cy="58"
              rx="210"
              ry="29"
              fill="none"
              stroke={theme.isLight ? "rgba(18,18,19,0.14)" : "rgba(255,255,255,0.14)"}
              strokeDasharray="2 5"
            />
          </svg>

          {/* Extruded Bold Condensed Label Centered on Pedestal */}
          <div
            className="absolute top-[22%] sm:top-[20%] text-center uppercase tracking-[-0.02em] pointer-events-none select-none"
            style={{
              fontFamily: "var(--solin-sans)",
              fontWeight: 800,
              fontStretch: "75%",
              fontSize: "clamp(1.65rem, 3.6vw, 3.35rem)",
              lineHeight: 0.9,
              color: discText,
              textShadow: theme.isLight
                ? "0 3px 0 rgba(18,18,19,0.18)"
                : "0 3px 0 rgba(0,0,0,0.65)",
            }}
          >
            {stageTag}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SolinStageCanvas({ project, theme, stageTag }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden select-none pointer-events-none">
      <WireframeCorridorRoom />
      <SolinStageExhibit
        project={project}
        theme={theme}
        stageTag={stageTag}
        index={0}
        variant="standalone"
      />
    </div>
  );
}
