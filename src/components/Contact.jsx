import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Info, Mail, Send } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "../data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "../utils/motion";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = SOCIAL_LINKS.email;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subjectLine = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`
    );
    const bodyText = encodeURIComponent(
      `Hi Pallavi,\n\n${form.message.trim()}\n\n---\nFrom: ${form.name.trim()}\nEmail: ${form.email.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subjectLine}&body=${bodyText}`;
    setSubmittedNotice(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-[#DED7CC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Have an idea?"
          italicAccent="Let's make it happen."
          subtitle="Open to software engineering internships, hackathon collaborations, and meaningful technical conversations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 min-w-0 space-y-4"
          >
            <div className="editorial-card-beige rounded-2xl p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B77B63] mb-2">
                Direct Email
              </p>
              <a
                href={SOCIAL_LINKS.email}
                className="font-display text-lg sm:text-xl font-medium text-[#302820] hover:text-[#B77B63] transition-colors break-all"
              >
                {PERSONAL_INFO.email}
              </a>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <motion.a
                  href={SOCIAL_LINKS.email}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#302820] hover:bg-[#B77B63] text-xs font-medium text-[#F8F5EF] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Email
                </motion.a>
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8F5EF] hover:bg-[#FAF7F2] border border-[#DED7CC] hover:border-[#B77B63] text-xs font-medium text-[#302820] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B77B63]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#81776D]" />
                      Copy Address
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <motion.a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="group editorial-card editorial-hover rounded-2xl p-4 sm:p-5 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EEE8DD] border border-[#DED7CC] group-hover:border-[#B77B63] flex items-center justify-center text-[#302820] transition-colors">
                    <LinkedInIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#302820]">LinkedIn</p>
                    <p className="text-xs text-[#81776D]">Pallavi Bhandari</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#81776D] group-hover:text-[#B77B63] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </motion.a>

              <motion.a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="group editorial-card editorial-hover rounded-2xl p-4 sm:p-5 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EEE8DD] border border-[#DED7CC] group-hover:border-[#B77B63] flex items-center justify-center text-[#302820] transition-colors">
                    <GitHubIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#302820]">GitHub</p>
                    <p className="text-xs text-[#81776D]">@pallavibhandari07</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#81776D] group-hover:text-[#B77B63] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 min-w-0 editorial-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-[#81776D] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#DED7CC] text-sm text-[#302820] placeholder:text-[#81776D]/70 focus:outline-none focus:border-[#B77B63] focus:ring-2 focus:ring-[#B77B63]/15 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-[#81776D] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#DED7CC] text-sm text-[#302820] placeholder:text-[#81776D]/70 focus:outline-none focus:border-[#B77B63] focus:ring-2 focus:ring-[#B77B63]/15 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium uppercase tracking-[0.14em] text-[#81776D] mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship opportunity / Project collaboration"
                className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#DED7CC] text-sm text-[#302820] placeholder:text-[#81776D]/70 focus:outline-none focus:border-[#B77B63] focus:ring-2 focus:ring-[#B77B63]/15 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-[0.14em] text-[#81776D] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a little about what you're building or looking for..."
                className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#DED7CC] text-sm text-[#302820] placeholder:text-[#81776D]/70 focus:outline-none focus:border-[#B77B63] focus:ring-2 focus:ring-[#B77B63]/15 transition-colors resize-y"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#302820] hover:bg-[#B77B63] text-[#F8F5EF] text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B77B63]"
              >
                <Send className="w-4 h-4" />
                Compose Email Draft
              </motion.button>

              <p className="inline-flex items-start gap-1.5 text-xs text-[#81776D] max-w-xs">
                <Info className="w-3.5 h-3.5 text-[#B77B63] shrink-0 mt-0.5" />
                <span>
                  Static site notice: without a mail backend, submitting opens
                  your email client via{" "}
                  <code className="text-[#302820]">mailto:</code>.
                </span>
              </p>
            </div>

            {submittedNotice && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="text-xs text-[#302820] bg-[#EEE8DD] border border-[#B77B63]/40 rounded-xl px-4 py-3"
              >
                Your email client should open with a pre-filled draft to{" "}
                <span className="font-mono">{PERSONAL_INFO.email}</span>. You can
                also copy the email address on the left if no mail app is configured.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
