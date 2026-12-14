import React, { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  Github,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setStatusNotice(`Copy failed — direct value: ${value}`);
    }
  };

  const buildWhatsAppHref = (customMessage?: string) => {
    const text = customMessage ?? PROFILE.whatsappDefaultMessage;
    return `${PROFILE.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const getFormWhatsAppHref = () => {
    const lines: string[] = [];
    lines.push(name.trim() ? `Hi Sambathkumar, I'm ${name.trim()}.` : 'Hi Sambathkumar,');
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    if (subject.trim()) lines.push(`Regarding: ${subject.trim()}`);
    lines.push(
      message.trim()
        ? `\n${message.trim()}`
        : '\nI viewed your portfolio and would like to connect regarding an opportunity.'
    );
    return buildWhatsAppHref(lines.join('\n'));
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeName = name.trim();
    const safeEmail = email.trim();
    const safeSubject = subject.trim();
    const safeMessage = message.trim();
    if (!safeName || !safeEmail || !safeSubject || !safeMessage) return;

    setStatusNotice(`Opening your email client to contact ${PROFILE.email}.`);
    const mailtoUrl =
      `mailto:${PROFILE.email}?subject=` +
      encodeURIComponent(`[Portfolio Inquiry] ${safeSubject} - ${safeName}`) +
      '&body=' +
      encodeURIComponent(`From: ${safeName} (${safeEmail})\n\n${safeMessage}`);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 scroll-mt-24 space-y-6"
    >
      {/* Stitch contact.html Large Glassmorphic Conversion Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4 }}
        className="relative glass-card rounded-[24px] p-6 sm:p-8 lg:p-10 shadow-glass-light dark:shadow-glass border border-slate-900/10 dark:border-white/15 overflow-hidden space-y-8"
      >
        {/* Top Violet-to-Cyan Accent Bar matching contact.html */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7C5CFF] via-[#22D3EE] to-[#7C5CFF]"
        />

        <div className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full inner-panel text-xs font-mono font-semibold text-[#0E7490] dark:text-[#5DE6FF]">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            DIRECT CONVERSION &amp; HIRING
          </span>
          <h2 id="contact-heading" className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Let&apos;s build something. I&apos;m {PROFILE.availability.toLowerCase()}.
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-[#B4BED6]">
            {PROFILE.relocation} · Full Stack / React Native CLI / React.js roles.
          </p>
        </div>

        {/* Direct Action Buttons Grid (Stitch contact.html 3-col action cards; hides empty links) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* 1. WhatsApp Me (Warm Amber Primary CTA matching contact.html) */}
          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 rounded-[18px] bg-[#FFB020] hover:bg-[#FFBA4B] text-[#120D02] shadow-amber transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFB020]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-[12px] bg-[#120D02]/10 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-bold text-sm">WhatsApp Me</div>
                <div className="text-xs font-medium text-[#120D02]/80">Fastest response</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          {/* 2. Call Now */}
          <a
            href={PROFILE.phoneHref}
            className="group flex items-center justify-between p-4 rounded-[18px] inner-panel hover:border-[#7C5CFF]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-[12px] bg-[#7C5CFF]/15 text-[#5833FF] dark:text-[#C5B7FF] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm">Call Now</div>
                <div className="font-mono text-xs text-slate-700 dark:text-[#B4BED6] tabular-nums">
                  {PROFILE.phoneDisplay}
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-[#B4BED6] shrink-0" aria-hidden="true" />
          </a>

          {/* 3. Email */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex items-center justify-between p-4 rounded-[18px] inner-panel hover:border-[#22D3EE]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-[12px] bg-[#22D3EE]/15 text-[#0E7490] dark:text-[#5DE6FF] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm">Email</div>
                <div className="font-mono text-xs text-slate-700 dark:text-[#B4BED6] truncate">
                  {PROFILE.email}
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-[#B4BED6] shrink-0" aria-hidden="true" />
          </a>

          {/* 4. LinkedIn */}
          {PROFILE.linkedinUrl ? (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-[18px] inner-panel hover:border-[#7C5CFF]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-[12px] bg-[#7C5CFF]/15 text-[#5833FF] dark:text-[#C5B7FF] flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm">LinkedIn</div>
                  <div className="text-xs text-slate-700 dark:text-[#B4BED6] truncate">
                    {PROFILE.linkedinLabel}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-[#B4BED6] shrink-0" aria-hidden="true" />
            </a>
          ) : null}

          {/* 5. GitHub (hidden when URL is empty) */}
          {PROFILE.githubUrl ? (
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-[18px] inner-panel hover:border-[#22D3EE]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-[12px] bg-[#22D3EE]/15 text-[#0E7490] dark:text-[#5DE6FF] flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-bold text-sm">GitHub</div>
                  <div className="text-xs text-slate-700 dark:text-[#B4BED6]">Repositories &amp; code</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-[#B4BED6] shrink-0" aria-hidden="true" />
            </a>
          ) : null}

          {/* 6. Resume PDF (hidden when URL is empty) */}
          {PROFILE.resumePdfUrl ? (
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-[18px] bg-gradient-to-r from-[#7C5CFF] to-[#0891B2] text-white shadow-md hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-[12px] bg-white/15 flex items-center justify-center shrink-0">
                  <Download className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-bold text-sm">Resume PDF</div>
                  <div className="text-xs text-white/85">Download CV</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        {/* Recruiter Inquiry Form (URL-encoded mailto & WhatsApp, no raw HTML) */}
        <form
          onSubmit={handleEmailSubmit}
          className="inner-panel rounded-[20px] p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Send className="w-4 h-4 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold tracking-tight">Direct Recruiter Message</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono text-[11px] font-semibold text-slate-700 dark:text-[#B4BED6] block mb-1.5"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Hiring Manager / Founder"
                className="w-full h-11 px-3.5 rounded-[12px] bg-white dark:bg-[#070A14] border border-slate-900/15 dark:border-white/15 text-sm focus:outline-none focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="font-mono text-[11px] font-semibold text-slate-700 dark:text-[#B4BED6] block mb-1.5"
              >
                Work Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full h-11 px-3.5 rounded-[12px] bg-white dark:bg-[#070A14] border border-slate-900/15 dark:border-white/15 text-sm focus:outline-none focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="font-mono text-[11px] font-semibold text-slate-700 dark:text-[#B4BED6] block mb-1.5"
              >
                Role or Scope
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="React Native / Full Stack role"
                className="w-full h-11 px-3.5 rounded-[12px] bg-white dark:bg-[#070A14] border border-slate-900/15 dark:border-white/15 text-sm focus:outline-none focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="font-mono text-[11px] font-semibold text-slate-700 dark:text-[#B4BED6] block mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={2}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share team stack, role details, or interview slots..."
              className="w-full p-3.5 rounded-[12px] bg-white dark:bg-[#070A14] border border-slate-900/15 dark:border-white/15 text-sm focus:outline-none focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF] resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 min-h-[44px] px-5 rounded-[14px] bg-[#7C5CFF] hover:bg-[#6A48F5] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Compose Email</span>
            </button>

            <a
              href={getFormWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                setStatusNotice(
                  `Opening WhatsApp chat with ${PROFILE.phoneDisplay} with your inquiry pre-filled.`
                )
              }
              className="flex-1 min-h-[44px] px-5 rounded-[14px] bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 dark:text-emerald-200 border border-emerald-500/35 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>
          </div>

          {statusNotice ? (
            <div
              role="status"
              aria-live="polite"
              className="p-3 rounded-[12px] bg-[#7C5CFF]/15 border border-[#7C5CFF]/30 text-xs font-medium text-center text-[#4B27D9] dark:text-[#D1C4FF]"
            >
              {statusNotice}
            </div>
          ) : null}
        </form>
      </motion.div>

      {/* Stitch contact.html Centered Quick-Copy Pill with aria-live toast */}
      <div className="flex flex-col items-center gap-2">
        <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2.5 rounded-full glass-card border border-slate-900/10 dark:border-white/15 shadow-glass-light dark:shadow-glass">
          <span className="text-xs font-semibold text-slate-700 dark:text-[#B4BED6]">
            Quick copy:
          </span>

          <button
            type="button"
            onClick={() => handleCopy('email', PROFILE.email)}
            aria-label={`Copy email address ${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full inner-panel hover:border-[#22D3EE]/50 text-xs font-mono font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            {copiedKey === 'email' ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#0E7490] dark:text-[#5DE6FF]" aria-hidden="true" />
            )}
            <span>{copiedKey === 'email' ? 'Copied!' : PROFILE.email}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
            aria-label={`Copy phone number ${PROFILE.phoneDisplay}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full inner-panel hover:border-[#7C5CFF]/50 text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
          >
            {copiedKey === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#5833FF] dark:text-[#C5B7FF]" aria-hidden="true" />
            )}
            <span>{copiedKey === 'phone' ? 'Copied!' : PROFILE.phoneDisplay}</span>
          </button>
        </div>

        {/* Accessible screen-reader announcement on copy */}
        <span className="sr-only" aria-live="polite" role="status">
          {copiedKey === 'email'
            ? 'Copied email address to clipboard.'
            : copiedKey === 'phone'
              ? 'Copied phone number to clipboard.'
              : ''}
        </span>
      </div>

      <footer className="py-8 text-center space-y-1.5">
        <p className="text-sm font-bold">
          {PROFILE.name} · {PROFILE.role}
        </p>
        <p className="text-xs text-slate-700 dark:text-[#B4BED6]">
          {PROFILE.location} · {PROFILE.email} · {PROFILE.phoneDisplay}
        </p>
      </footer>
    </section>
  );
};
