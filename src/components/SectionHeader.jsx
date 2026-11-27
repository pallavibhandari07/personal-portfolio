import { motion } from "framer-motion";

export function SectionHeader({ eyebrow, title, italicAccent, subtitle, align = "left" }) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl mb-12 sm:mb-14 ${alignment}`}
    >
      <p className="inline-flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B77B63] mb-4">
        <span className="h-px w-7 bg-[#B77B63]/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-[#302820] leading-[1.14]">
        {title}
        {italicAccent && (
          <>
            {" "}
            <em className="italic font-normal text-[#B77B63]">{italicAccent}</em>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[15px] sm:text-base text-[#81776D] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
