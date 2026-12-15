import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../../utils/motion";
import { ProjectContributions } from "./ProjectContributions";

export function ProjectOverview({ project }) {
  const { overview } = project;

  return (
    <section
      className="px-[var(--solin-gutter)] py-20 sm:py-28 bg-[#EAEAE6] text-[#121213] border-t border-black/15"
      style={{
        "--bg": "#EAEAE6",
        "--surface": "#DFDFDA",
        "--ink": "#121213",
        "--mu": "#55555B",
        "--lt": "#7A7A82",
        "--rule": "rgba(18,18,19,0.14)",
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 min-w-0 space-y-12"
          >
            <div>
              <h2 className="solin-mono text-xs uppercase tracking-[0.16em] text-[#FF521B] mb-4">
                About the Project
              </h2>
              <div className="text-[17px] sm:text-[18px] leading-[1.6] text-[var(--mu)] space-y-4">
                <p className="solin-lead text-[20px] sm:text-[23px] text-[var(--ink)]">
                  {overview.whatItIs}
                </p>
                <p>{overview.problemSolved}</p>
                <p>{overview.howItWorks}</p>
                <p>
                  <strong className="font-semibold text-[var(--ink)]">
                    Who it serves:
                  </strong>{" "}
                  {overview.whoCanUseIt}
                </p>
              </div>
            </div>

            <ProjectContributions items={project.whatIDid} />
          </motion.div>

          {/* Right Metadata Specification Column */}
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
            className="solin-mono lg:col-span-5 min-w-0 m-0 divide-y divide-[var(--rule)] border-y border-[var(--rule)] text-xs sm:text-[13px]"
          >
            <div className="py-4 grid grid-cols-[110px_1fr] gap-4 items-baseline">
              <dt className="uppercase tracking-[0.14em] text-[var(--ink)]">
                Role
              </dt>
              <dd className="m-0 text-[var(--mu)]">{project.role}</dd>
            </div>

            <div className="py-4 grid grid-cols-[110px_1fr] gap-4 items-baseline">
              <dt className="uppercase tracking-[0.14em] text-[var(--ink)]">
                Category
              </dt>
              <dd className="m-0 text-[var(--mu)]">{project.category}</dd>
            </div>

            <div className="py-4 grid grid-cols-[110px_1fr] gap-4 items-baseline">
              <dt className="uppercase tracking-[0.14em] text-[var(--ink)]">
                Status
              </dt>
              <dd className="m-0 text-[var(--mu)]">{project.status}</dd>
            </div>

            <div className="py-4 grid grid-cols-[110px_1fr] gap-4 items-baseline">
              <dt className="uppercase tracking-[0.14em] text-[var(--ink)]">
                Source
              </dt>
              <dd className="m-0">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lk-wave text-[var(--ink)] break-all"
                >
                  github.com/pallavibhandari07 ↗
                </a>
              </dd>
            </div>

            {project.liveUrl && (
              <div className="py-4 grid grid-cols-[110px_1fr] gap-4 items-baseline">
                <dt className="uppercase tracking-[0.14em] text-[var(--ink)]">
                  Live Demo
                </dt>
                <dd className="m-0">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lk-wave text-[var(--ink)] break-all"
                  >
                    {project.liveUrl.replace(/^https?:\/\//, "")} ↗
                  </a>
                </dd>
              </div>
            )}

            <div className="py-4 grid grid-cols-[110px_1fr] gap-4 items-baseline">
              <dt className="uppercase tracking-[0.14em] text-[var(--ink)]">
                Stack
              </dt>
              <dd className="m-0 text-[var(--mu)] leading-relaxed">
                {project.techStack.join(" · ")}
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
