import { motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Shield,
  Sparkles,
} from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../../utils/motion";

const TECH_ICONS = {
  code: Code2,
  server: Server,
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  check: CheckCircle2,
  layout: Layout,
  shield: Shield,
};

export function ProjectTechStack({ techDetails }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-10 border-b border-[var(--rule)]">
        <h2 className="solin-mono text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[#FF521B]">
          Technologies Used
        </h2>
        <span className="solin-mono text-xs uppercase tracking-[0.12em] text-[var(--mu)]">
          Stack &amp; architectural responsibilities
        </span>
      </div>

      <dl className="divide-y divide-[var(--rule)] border-b border-[var(--rule)] m-0">
        {techDetails.map((tech, idx) => {
          const Icon = TECH_ICONS[tech.iconKey] || Code2;
          return (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: EDITORIAL_EASE,
              }}
              className="py-5 grid grid-cols-1 sm:grid-cols-[260px_1fr] gap-2 sm:gap-8 items-baseline"
            >
              <dt className="inline-flex items-center gap-2.5 solin-lead text-xl text-[var(--ink)]">
                <Icon className="w-4 h-4 text-[var(--mu)] shrink-0" />
                <span>{tech.name}</span>
              </dt>
              <dd className="m-0 solin-mono text-xs sm:text-[13px] text-[var(--mu)]">
                {tech.role}
              </dd>
            </motion.div>
          );
        })}
      </dl>
    </div>
  );
}
