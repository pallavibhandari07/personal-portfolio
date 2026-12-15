import { useReducedMotion } from "framer-motion";

/**
 * Character-by-character clipped vertical reveal title matching andreysol.in [data-rise].
 * - mode="gsap": individual characters expose data-stage-char (and optional data-stage0-enter)
 *   for continuous ScrollTrigger scrub animation forward and backward.
 * - mode="css": plays reference cubic-bezier(0.2, 0.9, 0.25, 1.12) staggered upward letter reveal
 *   on mount (used on Case Sheet drawer and Project Hero).
 */
export function SolinRollTitle({
  text,
  mode = "gsap",
  stageKey = "0",
  enableEntryWrapper = false,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");
  let runningCharIdx = 0;

  return (
    <span className={`block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="solin-rise-title">
        {words.map((word, wordIdx) => (
          <span key={`${word}-${wordIdx}`} className="solin-rise-word">
            {Array.from(word).map((char, charIdx) => {
              const delaySec = (0.12 + Math.min(runningCharIdx, 24) * 0.032).toFixed(3);
              runningCharIdx += 1;

              if (mode === "gsap" && enableEntryWrapper) {
                return (
                  <span
                    key={`${wordIdx}-${charIdx}`}
                    data-stage0-enter={stageKey}
                    className="solin-rise-char"
                  >
                    <span data-stage-char={stageKey} className="solin-rise-char">
                      {char}
                    </span>
                  </span>
                );
              }

              return (
                <span
                  key={`${wordIdx}-${charIdx}`}
                  data-stage-char={mode === "gsap" ? stageKey : undefined}
                  className={
                    mode === "css" ? "solin-rise-char solin-rise-css" : "solin-rise-char"
                  }
                  style={mode === "css" ? { animationDelay: `${delaySec}s` } : undefined}
                >
                  {char}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}
