import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { PERSONAL_INFO, PROJECTS } from "../data/portfolioData";
import { EDITORIAL_EASE } from "../utils/motion";
import { ProjectDetailNav } from "../components/project-detail/ProjectDetailNav";
import { ProjectHero } from "../components/project-detail/ProjectHero";
import { ProjectOverview } from "../components/project-detail/ProjectOverview";
import { ProjectImageGallery } from "../components/project-detail/ProjectImageGallery";
import { ProjectFeatures } from "../components/project-detail/ProjectFeatures";
import { ProjectNavigation } from "../components/project-detail/ProjectNavigation";
import { Footer } from "../components/Footer";

export function ProjectDetail() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (project) {
      document.title = `${project.title} — ${PERSONAL_INFO.name}`;
    } else {
      document.title = `Project Not Found — ${PERSONAL_INFO.name}`;
    }
    return () => {
      document.title = `${PERSONAL_INFO.name} — Computer Science & Engineering (AI/ML)`;
    };
  }, [slug, project]);

  if (!project) {
    return (
      <div className="room-ink min-h-screen flex flex-col justify-between">
        <ProjectDetailNav />
        <main className="px-[var(--pad)] py-28 max-w-[1400px] mx-auto w-full">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--mu)] mb-4">
            404 · Project Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[var(--ink)] mb-8">
            This project page could not be located.
          </h1>
          <Link
            to="/#web"
            className="lk-wave text-sm uppercase tracking-[0.14em] text-[var(--ink)]"
          >
            ← Back to Selected Work
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const prevProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <motion.div
      key={project.slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
      className="solin-case min-h-screen bg-[#0C0C0D] text-[#F3F3F0]"
    >
      <ProjectDetailNav />
      <main>
        <ProjectHero
          project={project}
          index={projectIndex}
          total={PROJECTS.length}
        />
        <ProjectOverview project={project} />
        <ProjectImageGallery project={project} />
        <ProjectFeatures project={project} />
        <ProjectNavigation
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </main>
      <Footer />
    </motion.div>
  );
}
