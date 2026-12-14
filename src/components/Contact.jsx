import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Info, Mail, Send } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "../data/portfolioData";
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
    <section
      id="contact"
      className="room-ink px-[var(--pad)] py-20 sm:py-28 border-t border-[var(--rule)]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-12 border-b border-[#2E2C29]">
          <p className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[#A39E92]">
            VIII. Contact
          </p>
          <span className="font-serif italic text-lg text-[#A39E92]">
            Available for internships &amp; collaborations
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="font-serif text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[1.06] tracking-[-0.02em] max-w-4xl mb-14"
        >
          Want to build something together?{" "}
          <em className="italic text-[#A39E92]">Let&apos;s connect.</em>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 min-w-0 space-y-6"
          >
            <div className="border border-[#2E2C29] bg-[#11100C] p-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7A756B] mb-2">
                Direct Email
              </p>
              <a
                href={SOCIAL_LINKS.email}
                className="font-serif text-xl sm:text-2xl text-[#EFEADF] hover:underline underline-offset-4 break-all"
              >
                {PERSONAL_INFO.email}
              </a>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SOCIAL_LINKS.email}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#EFEADF] text-[#161511] hover:bg-[#D8D1C3] text-xs uppercase tracking-[0.12em] font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#2E2C29] hover:border-[#EFEADF] text-xs uppercase tracking-[0.12em] text-[#EFEADF] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="divide-y divide-[#2E2C29] border-y border-[#2E2C29]">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between hover:pl-1.5 transition-all"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="w-4 h-4 text-[#A39E92] group-hover:text-[#EFEADF]" />
                  <div>
                    <p className="font-serif text-lg text-[#EFEADF]">LinkedIn</p>
                    <p className="text-xs text-[#7A756B]">Pallavi Bhandari</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7A756B] group-hover:text-[#EFEADF]" />
              </a>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between hover:pl-1.5 transition-all"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="w-4 h-4 text-[#A39E92] group-hover:text-[#EFEADF]" />
                  <div>
                    <p className="font-serif text-lg text-[#EFEADF]">GitHub</p>
                    <p className="text-xs text-[#7A756B]">@pallavibhandari07</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#7A756B] group-hover:text-[#EFEADF]" />
              </a>
            </div>
          </motion.div>

          {/* Mailto Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 min-w-0 border border-[#2E2C29] bg-[#11100C] p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#A39E92] mb-2"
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
                  className="w-full px-3.5 py-3 bg-[#161511] border border-[#2E2C29] text-sm text-[#EFEADF] placeholder:text-[#7A756B] focus:outline-none focus:border-[#EFEADF] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#A39E92] mb-2"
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
                  className="w-full px-3.5 py-3 bg-[#161511] border border-[#2E2C29] text-sm text-[#EFEADF] placeholder:text-[#7A756B] focus:outline-none focus:border-[#EFEADF] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#A39E92] mb-2"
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
                className="w-full px-3.5 py-3 bg-[#161511] border border-[#2E2C29] text-sm text-[#EFEADF] placeholder:text-[#7A756B] focus:outline-none focus:border-[#EFEADF] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#A39E92] mb-2"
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
                placeholder="Tell me a little about what you're working on..."
                className="w-full px-3.5 py-3 bg-[#161511] border border-[#2E2C29] text-sm text-[#EFEADF] placeholder:text-[#7A756B] focus:outline-none focus:border-[#EFEADF] transition-colors resize-y"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#EFEADF] text-[#161511] hover:bg-[#D8D1C3] text-xs uppercase tracking-[0.14em] font-medium transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                Compose Email Draft
              </button>

              <p className="inline-flex items-start gap-1.5 text-[11px] text-[#7A756B] max-w-xs">
                <Info className="w-3.5 h-3.5 text-[#A39E92] shrink-0 mt-0.5" />
                <span>
                  Static site notice: submitting opens your email client via{" "}
                  <code className="text-[#EFEADF]">mailto:</code> (no server backend).
                </span>
              </p>
            </div>

            {submittedNotice && (
              <p
                role="status"
                className="text-xs text-[#EFEADF] border border-[#2E2C29] bg-[#161511] px-4 py-3"
              >
                Your email client should open with a pre-filled draft to{" "}
                <span>{PERSONAL_INFO.email}</span>. You can also copy the email
                address on the left if no mail app is configured.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
