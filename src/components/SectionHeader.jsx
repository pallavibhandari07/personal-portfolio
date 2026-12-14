import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";

export function SectionHeader({ eyebrow, title, italicAccent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[#2E2C29]"
    >
      <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[#A39E92]">
        {eyebrow}
      </p>
      {(title || italicAccent) && (
        <h2 className="font-serif text-lg sm:text-xl text-[#EFEADF]">
          {title}
          {italicAccent && (
            <>
              {" "}
              <em className="italic text-[#A39E92]">{italicAccent}</em>
            </>
          )}
        </h2>
      )}
    </motion.div>
  );
}
