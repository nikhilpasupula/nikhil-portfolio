import { useState, useEffect, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const ROTATING_PROMPTS = [
  'Your name...',
  'Say hello...',
  "Let's collaborate...",
  'Hiring for an AI/ML role?',
];

export function Contact() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromptIdx((prev) => (prev + 1) % ROTATING_PROMPTS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || 'Recruiter / Collaborator'}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass-card rounded-3xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-start">
          {/* Left column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-400">
                Let&apos;s talk
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Let&apos;s build something impactful.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Open to AI/ML, Data Science, and Full Stack internships or engineering
                collaborations. If you have an opportunity or idea, reach out directly.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email + copy button */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 hover:border-teal-400/35 transition-colors">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 text-sm text-slate-200 hover:text-teal-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 text-xs text-slate-300 shrink-0 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/-/g, '')}`}
                className="flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 text-sm text-slate-200 hover:text-teal-300 hover:border-teal-400/35 transition-colors"
              >
                <span className="flex items-center gap-3 font-mono text-xs sm:text-sm">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                  {PROFILE.phone}
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 text-sm font-medium text-slate-200 hover:text-teal-300 hover:border-teal-400/35 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-teal-400" />
                    GitHub
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 text-sm font-medium text-slate-200 hover:text-teal-300 hover:border-teal-400/35 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-teal-400" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={ROTATING_PROMPTS[promptIdx]}
                  className="w-full rounded-2xl bg-slate-950/70 border border-white/10 focus:border-teal-400/60 focus:outline-none px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full rounded-2xl bg-slate-950/70 border border-white/10 focus:border-teal-400/60 focus:outline-none px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or idea..."
                className="w-full rounded-2xl bg-slate-950/70 border border-white/10 focus:border-teal-400/60 focus:outline-none px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 hover:brightness-105 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>

              {submitted && (
                <span className="text-xs font-mono text-teal-300">
                  Opening your email client to send directly to {PROFILE.email}…
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
