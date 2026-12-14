import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X } from "lucide-react";
import {
  ABOUT_CONTENT,
  ABOUT_SKILLS,
  CERTIFICATIONS,
  CODING_PROFILES,
  EDUCATION_TIMELINE,
  PERSONAL_INFO,
  SOCIAL_LINKS,
} from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";
import { AboutNatureCanvas } from "./AboutNatureCanvas";
import { FinalShoreScene } from "./FinalShoreScene";
import { CodeChefIcon, CodeforcesIcon, LeetCodeIcon } from "./Icons";

const CODING_PROFILE_ICONS = {
  leetcode: LeetCodeIcon,
  codechef: CodeChefIcon,
  codeforces: CodeforcesIcon,
};

export function About() {
  const [selectedCert, setSelectedCert] = useState(null);
  const aboutSectionRef = useRef(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      ref={aboutSectionRef}
      id="about"
      aria-label="About Pallavi Bhandari"
      className="room-paper about-room"
    >
      {/* Nature-inspired animated background (new leaves, light motes, gentle parallax & distant birds) */}
      <AboutNatureCanvas containerRef={aboutSectionRef} />

      {/* Main About Content Block matching siman.li .ferry */}
      <div className="ferry-section border-t border-[var(--ink)] relative z-10">
        <p className="ferry-eyebrow">{ABOUT_CONTENT.eyebrow}</p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="ferry-big"
        >
          <span>{ABOUT_CONTENT.headingLead} </span>
          <em>{ABOUT_CONTENT.headingAccent}</em>
          <svg
            viewBox="0 0 16 25"
            aria-hidden="true"
            className="inline-block ml-2 sm:ml-3 align-baseline h-[0.34em] w-auto overflow-visible"
          >
            <g
              transform="translate(8,23.5)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M-2,0 L0,-6.5 L2,0 M0,-6.5 V-13.5 M0,-11.5 l3.5,4" />
              <path d="M0,-18.3 a2.4,2.4 0 1,0 0.1,0" />
              <g transform="translate(0,-11.5)">
                <path className="hi-wave-arm" d="M0,0 l-4,-4.5" />
              </g>
            </g>
          </svg>
        </motion.h2>

        {/* Portrait (original colors, zero caption below) & Personal Bio */}
        <div className="ferry-row">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            className="ferry-photo-wrap m-0 mx-auto md:mx-0 w-full"
          >
            <span className="scroll-rod" aria-hidden="true" />
            <div className="relative overflow-hidden border-x border-[var(--mid)]/70 bg-[var(--surface)]">
              <img
                src="/pallavi-portrait.webp"
                alt="Portrait"
                loading="lazy"
                className="w-full h-auto aspect-[3/4] object-cover block"
              />
            </div>
            <span className="scroll-rod" aria-hidden="true" />
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
            className="ferry-bio min-w-0"
          >
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => {
              if (paragraph.includes("(पल्लवी)")) {
                const [before, after] = paragraph.split("पल्लवी");
                return (
                  <p key={idx}>
                    {before}
                    <span lang="hi">पल्लवी</span>
                    {after}
                  </p>
                );
              }
              return <p key={idx}>{paragraph}</p>;
            })}

            {/* Primary Contact & Main Web Links (zero duplicate LeetCode here) */}
            <p className="ferry-links m-0 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <a
                href={SOCIAL_LINKS.email}
                className="underline decoration-[var(--mid)] underline-offset-4 hover:decoration-[var(--ink)] transition-colors"
              >
                {PERSONAL_INFO.email}
              </a>
              <span aria-hidden="true" className="text-[var(--mu)]">
                ·
              </span>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--mid)] underline-offset-4 hover:decoration-[var(--ink)] transition-colors"
              >
                résumé
              </a>
              <span aria-hidden="true" className="text-[var(--mu)]">
                ·
              </span>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--mid)] underline-offset-4 hover:decoration-[var(--ink)] transition-colors"
              >
                github
              </a>
              <span aria-hidden="true" className="text-[var(--mu)]">
                ·
              </span>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--mid)] underline-offset-4 hover:decoration-[var(--ink)] transition-colors"
              >
                linkedin
              </a>
            </p>
          </motion.div>
        </div>

        {/* Quiet Editorial Monospace Dossier (Skills, Online Profiles, Education, Certifications) */}
        <dl className="facts-grid">
          {/* 1. Skills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="facts-row"
          >
            <dt className="facts-dt">Skills</dt>
            <dd className="facts-dd space-y-2.5">
              {ABOUT_SKILLS.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 sm:grid-cols-[148px_minmax(0,1fr)] gap-1 sm:gap-5 items-baseline"
                >
                  <span className="facts-org">{group.category}</span>
                  <ul className="facts-list">
                    {group.items.map((item) => (
                      <li key={item} className="facts-list-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </dd>
          </motion.div>

          {/* 2. Online Profiles (Competitive Programming & Coding Platforms) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="facts-row"
          >
            <dt className="facts-dt">Online Profiles</dt>
            <dd className="facts-dd">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                {CODING_PROFILES.map((profile) => {
                  const Icon = CODING_PROFILE_ICONS[profile.iconKey] || LeetCodeIcon;
                  return (
                    <a
                      key={profile.name}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lk-wave inline-flex items-center gap-2 text-[var(--ink)] !no-underline transition-transform duration-300 hover:-translate-y-px"
                    >
                      <Icon className="w-4 h-4 text-[var(--mu)] shrink-0" />
                      <span>{profile.name}</span>
                    </a>
                  );
                })}
              </div>
            </dd>
          </motion.div>

          {/* 3. Education (B.Tech + Class XII 2025 + Class X 2023) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="facts-row"
          >
            <dt className="facts-dt">Education</dt>
            <dd className="facts-dd space-y-4">
              {EDUCATION_TIMELINE.map((edu, idx) => (
                <div key={idx} className="facts-role">
                  <span className="facts-org">{edu.institution}</span>
                  <span>
                    {edu.qualification}
                    {edu.university && (
                      <span className="block opacity-75">
                        University: {edu.university}
                      </span>
                    )}
                  </span>
                  <span className="sm:text-right">{edu.date || ""}</span>
                </div>
              ))}
            </dd>
          </motion.div>

          {/* 4. Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="facts-row"
          >
            <dt className="facts-dt">Certifications</dt>
            <dd className="facts-dd space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.certificateId} className="facts-role">
                  <span className="facts-org">{cert.issuer}</span>
                  <span>
                    {cert.title} · ID: {cert.certificateId}{" "}
                    <span className="inline-flex items-center gap-3 ml-1">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="underline decoration-[var(--mid)] underline-offset-4 hover:text-[var(--ink)] hover:decoration-[var(--ink)] transition-colors"
                      >
                        View Certificate
                      </button>
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[var(--mid)] underline-offset-4 hover:text-[var(--ink)] hover:decoration-[var(--ink)] transition-colors"
                      >
                        PDF ↗
                      </a>
                    </span>
                  </span>
                  <span className="sm:text-right">{cert.completionDate}</span>
                </div>
              ))}
            </dd>
          </motion.div>
        </dl>
      </div>

      {/* Immersive Twilight Shore Ending (Moon, Clouds, Birds, River & Moving Boat) */}
      <FinalShoreScene />

      {/* Certificate Modal Viewer */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="fixed inset-0 z-50 bg-[#0C0B09]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#161511] border border-[#2E2C29] shadow-2xl overflow-hidden text-[#EFEADF]"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#2E2C29]">
                <div>
                  <h4
                    id="certificate-modal-title"
                    className="font-serif text-lg sm:text-xl text-[#EFEADF]"
                  >
                    {selectedCert.issuer} — {selectedCert.title}
                  </h4>
                  <p className="text-xs text-[#A39E92]">
                    ID: {selectedCert.certificateId} · {selectedCert.completionDate}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={selectedCert.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#2E2C29] hover:border-[#EFEADF] text-xs uppercase tracking-[0.1em] text-[#EFEADF] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="p-2 border border-[#2E2C29] text-[#A39E92] hover:text-[#EFEADF] hover:border-[#EFEADF] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-[#11100C] flex items-center justify-center">
                <img
                  src={selectedCert.previewImage}
                  alt={`${selectedCert.issuer} ${selectedCert.title} Certificate`}
                  className="w-full max-h-[72vh] object-contain border border-[#2E2C29] bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
