import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { MaterialIcon } from './MaterialIcon';

export const ContactAndFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedChannel, setSubmittedChannel] = useState<'email' | 'whatsapp' | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored in restricted contexts
    }
  };

  const buildWhatsAppHref = (customMessage?: string) => {
    const text =
      customMessage ??
      `Hi Sambathkumar, I viewed your portfolio and would like to connect regarding an opportunity.`;
    return `${PROFILE.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const getFormWhatsAppHref = () => {
    const parts: string[] = [];
    if (name.trim()) parts.push(`Hi Sambathkumar, I'm ${name.trim()}.`);
    else parts.push('Hi Sambathkumar,');
    if (email.trim()) parts.push(`Email: ${email.trim()}`);
    if (subject.trim()) parts.push(`Regarding: ${subject.trim()}`);
    if (message.trim()) parts.push(`\n${message.trim()}`);
    else parts.push("I viewed your portfolio and would like to connect.");
    return buildWhatsAppHref(parts.join('\n'));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      return;
    }

    setSubmittedChannel('email');
    const mailtoUrl =
      `mailto:${PROFILE.email}?subject=` +
      encodeURIComponent(`[Portfolio Inquiry] ${subject.trim()} - ${name.trim()}`) +
      '&body=' +
      encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 350);
  };

  return (
    <div className="space-y-8">
      <section id="contact-section" className="flex flex-col w-full space-y-5 scroll-mt-20">
        <div>
          <div className="flex items-center gap-2 mb-1 text-[#4fd8eb]">
            <MaterialIcon name="handshake" className="text-[19px]" />
            <span className="font-mono text-xs font-semibold tracking-wide">
              Start A Conversation
            </span>
          </div>
          <h3 className="font-display text-2xl md:text-[28px] text-[#e2e2e9] font-bold leading-tight text-balance">
            Let&apos;s Build Something Great Together.
          </h3>
          <p className="text-sm text-[#c2c6d6] mt-1.5 max-w-2xl leading-relaxed">
            Whether you have an immediate mobile engineering opening, need an iOS deployment rescue,
            or want to discuss architecture, reach out via email or WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Direct Reach Channels */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-xl bg-[#1e1f25] border border-[#424753]/25 flex items-center justify-between gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 min-w-0 flex-1 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#282a2f] flex items-center justify-center text-[#aec6ff] shrink-0">
                  <MaterialIcon name="mail" className="text-[20px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[11px] text-[#c2c6d6]">Email Address</span>
                  <span className="font-mono text-[13px] text-[#e2e2e9] group-hover:text-[#aec6ff] transition-colors truncate font-semibold">
                    {PROFILE.email}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="min-w-[44px] min-h-[44px] rounded-lg bg-[#282a2f] hover:bg-[#37393f] text-[#c2c6d6] hover:text-[#e2e2e9] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <MaterialIcon
                  name={copiedKey === 'email' ? 'check' : 'content_copy'}
                  className={`text-[18px] ${copiedKey === 'email' ? 'text-[#4fd8eb]' : ''}`}
                />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#1e1f25] border border-[#424753]/25 flex items-center justify-between gap-2">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 min-w-0 flex-1 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#282a2f] flex items-center justify-center text-[#4fd8eb] shrink-0">
                  <MaterialIcon name="call" className="text-[20px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[11px] text-[#c2c6d6]">
                    Direct Phone / Call
                  </span>
                  <span className="font-mono text-[13px] text-[#e2e2e9] group-hover:text-[#4fd8eb] transition-colors font-semibold tabular-nums">
                    {PROFILE.phoneDisplay}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
                aria-label="Copy phone number"
                className="min-w-[44px] min-h-[44px] rounded-lg bg-[#282a2f] hover:bg-[#37393f] text-[#c2c6d6] hover:text-[#e2e2e9] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <MaterialIcon
                  name={copiedKey === 'phone' ? 'check' : 'content_copy'}
                  className={`text-[18px] ${copiedKey === 'phone' ? 'text-[#4fd8eb]' : ''}`}
                />
              </button>
            </div>

            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#1e1f25] border border-[#4fd8eb]/30 flex items-center justify-between gap-3 hover:bg-[#282a2f] transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#00363d] flex items-center justify-center text-[#4fd8eb] shrink-0">
                  <MaterialIcon name="chat" className="text-[20px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[11px] text-[#4fd8eb]">
                    WhatsApp Direct Message
                  </span>
                  <span className="font-mono text-[13px] text-[#e2e2e9] group-hover:text-[#4fd8eb] transition-colors truncate font-semibold tabular-nums">
                    Chat on WhatsApp ({PROFILE.phoneDisplay})
                  </span>
                </div>
              </div>
              <MaterialIcon name="open_in_new" className="text-[#4fd8eb] text-[18px] shrink-0" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#1e1f25] border border-[#424753]/25 flex items-center justify-between gap-3 hover:bg-[#282a2f] transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#282a2f] flex items-center justify-center text-[#aec6ff] shrink-0">
                  <MaterialIcon name="link" className="text-[20px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[11px] text-[#c2c6d6]">LinkedIn Profile</span>
                  <span className="font-mono text-[13px] text-[#e2e2e9] group-hover:text-[#aec6ff] transition-colors truncate font-semibold">
                    {PROFILE.linkedinLabel}
                  </span>
                </div>
              </div>
              <MaterialIcon name="open_in_new" className="text-[#c2c6d6] text-[18px] shrink-0" />
            </a>
          </div>

          {/* Direct Inquiry Form */}
          <div className="lg:col-span-7 p-5 rounded-2xl bg-[#1e1f25] border border-[#424753]/25 shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <MaterialIcon name="send" className="text-[#4fd8eb] text-[20px]" />
              <h4 className="font-display text-lg text-[#e2e2e9] font-bold">Direct Inquiry</h4>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="font-mono text-[11px] text-[#c2c6d6] block mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Engineering Manager / Founder"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0c0e13] border border-[#424753]/30 text-[#e2e2e9] placeholder:text-[#8c909f] text-sm focus:outline-none focus:border-[#aec6ff] focus:ring-1 focus:ring-[#aec6ff]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-email"
                    className="font-mono text-[11px] text-[#c2c6d6] block mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0c0e13] border border-[#424753]/30 text-[#e2e2e9] placeholder:text-[#8c909f] text-sm focus:outline-none focus:border-[#aec6ff] focus:ring-1 focus:ring-[#aec6ff]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-subject"
                  className="font-mono text-[11px] text-[#c2c6d6] block mb-1.5"
                >
                  Subject / Role Opportunity
                </label>
                <input
                  id="inq-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Senior Mobile Engineer / Contract / Full-time"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#0c0e13] border border-[#424753]/30 text-[#e2e2e9] placeholder:text-[#8c909f] text-sm focus:outline-none focus:border-[#aec6ff] focus:ring-1 focus:ring-[#aec6ff]"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="font-mono text-[11px] text-[#c2c6d6] block mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="inq-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your tech stack and requirements..."
                  className="w-full p-3.5 rounded-lg bg-[#0c0e13] border border-[#424753]/30 text-[#e2e2e9] placeholder:text-[#8c909f] text-sm focus:outline-none focus:border-[#aec6ff] focus:ring-1 focus:ring-[#aec6ff] resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={getFormWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSubmittedChannel('whatsapp')}
                  className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#4fd8eb] text-[#00363d] font-mono text-[13px] font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#97f0ff] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4fd8eb]"
                >
                  <MaterialIcon name="chat" className="text-[18px]" />
                  <span>Send via WhatsApp</span>
                </a>

                <button
                  type="submit"
                  className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#aec6ff] text-[#002e6a] font-mono text-[13px] font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#d8e2ff] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aec6ff]"
                >
                  <MaterialIcon name="mail" className="text-[18px]" />
                  <span>Send via Email</span>
                </button>

                {submittedChannel ? (
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                      setSubmittedChannel(null);
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#282a2f] text-[#c2c6d6] hover:text-[#e2e2e9] font-mono text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    Clear
                  </button>
                ) : null}
              </div>

              {submittedChannel === 'email' ? (
                <div
                  role="status"
                  className="p-3 rounded-lg bg-[#282a2f] border border-[#aec6ff]/30 text-[#aec6ff] font-mono text-xs text-center"
                >
                  Inquiry prepared — launching your default mail client for {PROFILE.email}.
                </div>
              ) : null}

              {submittedChannel === 'whatsapp' ? (
                <div
                  role="status"
                  className="p-3 rounded-lg bg-[#282a2f] border border-[#4fd8eb]/30 text-[#4fd8eb] font-mono text-xs text-center"
                >
                  Opening WhatsApp chat with {PROFILE.phoneDisplay} with your message pre-filled.
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-center pt-6 pb-2 text-center border-t border-[#424753]/25">
        <div className="flex items-center gap-2 text-[#4fd8eb] mb-1">
          <MaterialIcon name="terminal" className="text-[16px]" />
          <span className="font-mono text-xs font-semibold tracking-wide">
            {PROFILE.name} · Portfolio
          </span>
        </div>
        <p className="text-xs text-[#c2c6d6]">
          {PROFILE.title} · {PROFILE.location}
        </p>
        <p className="font-mono text-[11px] text-[#8c909f] mt-1.5">
          Engineered with precision for high-performance mobile &amp; web.
        </p>
      </footer>
    </div>
  );
};
