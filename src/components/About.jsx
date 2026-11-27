import { motion } from "framer-motion";
import { ABOUT_HIGHLIGHTS } from "../data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import {
  EDITORIAL_EASE,
  VIEWPORT_CONFIG,
  staggerChild,
  staggerContainer,
} from "../utils/motion";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-[#DED7CC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="About"
          title="A little about"
          italicAccent="what I do."
          subtitle="Combining foundational computer science with full-stack engineering, algorithmic problem-solving, and applied Generative AI."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Biography Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-7 min-w-0 space-y-5 text-[#302820]/90 text-[15px] sm:text-base leading-[1.8]"
          >
            <motion.p
              variants={staggerChild}
              className="first-letter:font-display first-letter:text-5xl first-letter:font-medium first-letter:text-[#B77B63] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85]"
            >
              I am a second-year B.Tech student specializing in{" "}
              <strong className="font-semibold text-[#302820]">
                Computer Science and Engineering (AI/ML)
              </strong>{" "}
              at Mirai School of Technology, with an expected graduation in 2029.
              I am interested in building reliable software systems and
              understanding how different layers of technology—from user
              interfaces to backend services and databases—work together.
            </motion.p>

            <motion.p variants={staggerChild}>
              My technical experience spans{" "}
              <strong className="font-semibold text-[#302820]">
                Full-Stack Development
              </strong>
              , using React, Vite, Node.js, Express.js, and MongoDB to develop
              end-to-end applications, REST APIs, data models, and authentication
              workflows.
            </motion.p>

            <motion.p variants={staggerChild}>
              I continuously strengthen my problem-solving and analytical
              abilities through{" "}
              <strong className="font-semibold text-[#302820]">
                Data Structures and Algorithms in C++
              </strong>
              . I also explore{" "}
              <strong className="font-semibold text-[#302820]">
                Generative AI and Retrieval-Augmented Generation (RAG)
              </strong>{" "}
              using Python, LangChain, Gemini API, and ChromaDB to develop
              practical AI-powered applications.
            </motion.p>

            <motion.p variants={staggerChild}>
              Through projects and collaborative development, I aim to strengthen
              my software engineering fundamentals, write maintainable code, and
              apply technology to solve meaningful problems.
            </motion.p>
          </motion.div>

          {/* Warm Soft-Beige Editorial Highlights Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 min-w-0 editorial-card-beige rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#DED7CC]">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#81776D] font-semibold">
                At a Glance
              </span>
              <span className="font-display italic text-sm text-[#B77B63]">
                Profile Summary
              </span>
            </div>

            <div className="divide-y divide-[#DED7CC]">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#B77B63] font-medium">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[#302820]">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-sm text-[#81776D]">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
