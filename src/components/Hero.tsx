import { FileText, ArrowUpRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full glass-panel px-4 py-1.5 text-xs sm:text-sm font-medium text-teal-300 border border-teal-500/25">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              {PROFILE.badge}
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                {PROFILE.headlinePrefix}{' '}
                <span className="bg-gradient-to-r from-teal-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                  {PROFILE.name}
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
                {PROFILE.taglineLead}{' '}
                <span className="text-slate-100 font-medium">{PROFILE.taglineSub}</span>
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 hover:shadow-teal-400/35 hover:brightness-105 transition-all"
              >
                <FileText className="w-4 h-4" />
                View Resume
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full glass-panel px-6 py-3 text-sm font-semibold text-white hover:border-teal-400/40 hover:bg-white/10 transition-all"
              >
                Contact Me
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-full glass-panel text-slate-300 hover:text-teal-300 hover:border-teal-400/40 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-full glass-panel text-slate-300 hover:text-teal-300 hover:border-teal-400/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send Email"
                  className="p-2.5 rounded-full glass-panel text-slate-300 hover:text-teal-300 hover:border-teal-400/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Highlight pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {PROFILE.heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-1.5 text-xs font-mono text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right column: Code Mindset Card (matching Keerthi's style) */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-1 shadow-2xl shadow-black/50 animate-float-slow">
              <div className="rounded-xl bg-[#070b16]/90 border border-white/5 overflow-hidden">
                {/* Window bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-teal-400" />
                    <span>mindset.ts</span>
                  </div>
                </div>

                {/* Code block */}
                <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-2.5 leading-relaxed">
                  {PROFILE.mindsetLines.map((line, idx) => (
                    <div key={line.text} className="flex items-start gap-4">
                      <span className="text-slate-600 select-none w-4 text-right">
                        {idx + 1}
                      </span>
                      <span className={line.color}>{line.text}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom status bar */}
                <div className="px-5 py-3 border-t border-white/10 bg-gradient-to-r from-teal-500/10 via-transparent to-indigo-500/10 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>IARE · Hyderabad</span>
                  <span className="text-teal-300">Open to Opportunities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
