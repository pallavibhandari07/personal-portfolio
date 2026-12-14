import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ExternalLink, Eye, X } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolioData";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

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
      id="certifications"
      className="room-ink px-[var(--pad)] py-20 sm:py-24 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[#2E2C29]">
          <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[#A39E92]">
            VI. Certifications
          </p>
          <span className="font-serif italic text-lg text-[#A39E92]">
            Verified credentials
          </span>
        </div>

        <div className="space-y-8">
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.certificateId}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-12 items-start border-b border-[#2E2C29] pb-10"
            >
              {/* Framed Certificate Preview */}
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Preview ${cert.title} certificate`}
                className="group relative w-full max-w-[260px] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#EFEADF]"
              >
                <span className="scroll-rod" aria-hidden="true" />
                <div className="relative aspect-[4/3] overflow-hidden border-x border-[#B4AEA1]/60 bg-[#11100C]">
                  <img
                    src={cert.previewImage}
                    alt={`${cert.issuer} ${cert.title} Certificate`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#161511]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#161511] border border-[#EFEADF]/60 text-[11px] uppercase tracking-[0.14em] text-[#EFEADF]">
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </span>
                  </div>
                </div>
                <span className="scroll-rod" aria-hidden="true" />
              </button>

              {/* Details */}
              <div className="flex flex-col justify-between">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#EFEADF]">
                    {cert.title}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#A39E92]">
                    Issued by {cert.issuer}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#A39E92] border-y border-[#2E2C29] py-3">
                  <span>
                    Completion Date:{" "}
                    <strong className="font-normal text-[#EFEADF]">
                      {cert.completionDate}
                    </strong>
                  </span>
                  <span>
                    Certificate ID:{" "}
                    <strong className="font-normal text-[#EFEADF]">
                      {cert.certificateId}
                    </strong>
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[#A39E92] max-w-2xl">
                  {cert.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.14em]">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="lk-wave text-[#EFEADF]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Certificate
                  </button>

                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lk-wave text-[#A39E92] hover:text-[#EFEADF] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open PDF ↗
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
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
              className="w-full max-w-3xl bg-[#161511] border border-[#2E2C29] shadow-2xl overflow-hidden"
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
