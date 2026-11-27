import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, CheckCircle2, Download, ExternalLink, Eye, X } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolioData";
import { SectionHeader } from "./SectionHeader";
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
      className="py-20 sm:py-28 border-t border-[#DED7CC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified"
          italicAccent="credentials."
          subtitle="Recognized training and verified completion credentials."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.certificateId}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="lg:col-span-9 editorial-card editorial-hover rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-7 items-start"
            >
              {/* Matted Certificate Thumbnail Preview */}
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Preview ${cert.title} certificate`}
                className="group relative w-full sm:w-56 aspect-[4/3] shrink-0 rounded-2xl overflow-hidden border border-[#DED7CC] bg-[#EEE8DD] p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63] cursor-pointer"
              >
                <div className="relative w-full h-full rounded-xl overflow-hidden border border-[#DED7CC]">
                  <img
                    src={cert.previewImage}
                    alt={`${cert.issuer} ${cert.title} Certificate`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#302820]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8F5EF] text-xs font-medium text-[#302820] border border-[#DED7CC] shadow-sm">
                      <Eye className="w-3.5 h-3.5 text-[#B77B63]" />
                      Preview
                    </span>
                  </div>
                </div>
              </button>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEE8DD] border border-[#DED7CC] text-[#302820] text-xs font-medium mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B77B63]" />
                  Verified Credential
                </div>

                <h3 className="font-display text-2xl font-medium text-[#302820]">
                  {cert.title}
                </h3>

                <p className="mt-1.5 text-sm text-[#81776D] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#B77B63]" />
                  Issued by{" "}
                  <span className="font-semibold text-[#302820]">
                    {cert.issuer}
                  </span>
                </p>

                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#F8F5EF] border border-[#DED7CC] px-3.5 py-2.5">
                    <dt className="uppercase tracking-[0.16em] text-[10px] text-[#81776D]">
                      Completion Date
                    </dt>
                    <dd className="mt-1 font-mono text-[#302820]">
                      {cert.completionDate}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-[#F8F5EF] border border-[#DED7CC] px-3.5 py-2.5">
                    <dt className="uppercase tracking-[0.16em] text-[10px] text-[#81776D]">
                      Certificate ID
                    </dt>
                    <dd className="mt-1 font-mono text-[#B77B63] font-medium">
                      {cert.certificateId}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-sm text-[#81776D] leading-relaxed">
                  {cert.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#302820] hover:bg-[#B77B63] text-[#F8F5EF] text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Certificate
                  </motion.button>

                  <motion.a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EEE8DD] hover:bg-[#E5DDD0] border border-[#DED7CC] hover:border-[#B77B63] text-[#302820] text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#B77B63]" />
                    Open PDF
                  </motion.a>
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
            className="fixed inset-0 z-50 bg-[#302820]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl overflow-hidden bg-[#F8F5EF] border border-[#DED7CC] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#DED7CC] bg-[#FAF7F2]">
                <div>
                  <h4
                    id="certificate-modal-title"
                    className="font-display font-medium text-lg text-[#302820]"
                  >
                    {selectedCert.issuer} — {selectedCert.title}
                  </h4>
                  <p className="font-mono text-xs text-[#81776D]">
                    ID: {selectedCert.certificateId} · {selectedCert.completionDate}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EEE8DD] hover:bg-[#E5DDD0] border border-[#DED7CC] text-xs font-medium text-[#302820] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#B77B63]" />
                    Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="p-2 rounded-full text-[#81776D] hover:text-[#302820] hover:bg-[#EEE8DD] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-[#EEE8DD] flex items-center justify-center">
                <img
                  src={selectedCert.previewImage}
                  alt={`${selectedCert.issuer} ${selectedCert.title} Certificate`}
                  className="w-full max-h-[72vh] object-contain rounded-xl border border-[#DED7CC] bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
