export function ProjectContributions({ items }) {
  return (
    <div className="pt-8 border-t border-[var(--rule)]">
      <h2 className="solin-mono text-xs uppercase tracking-[0.16em] text-[#FF521B] mb-5">
        What I Did
      </h2>
      <ul className="space-y-3 text-sm sm:text-[15px] leading-[1.65] text-[var(--mu)]">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="solin-mono text-[11px] text-[var(--ink)] opacity-60 mt-1 shrink-0">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
