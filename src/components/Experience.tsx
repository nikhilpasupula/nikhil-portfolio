import { Award, Code, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import {
  CODING_PROFILES,
  CREDENTIALS,
  EXPERIENCE_TIMELINE,
  PROFILE,
} from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Heading */}
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-400">
            Experience &amp; Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            A timeline of building, researching, and shipping.
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[7px] sm:before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-teal-400/70 before:via-indigo-400/40 before:to-transparent">
          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={`${item.period}-${item.role}`} className="relative">
              {/* Timeline dot */}
              <span className="absolute -left-6 sm:-left-8 top-6 h-4 w-4 rounded-full bg-[#060913] border-2 border-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.6)]" />

              <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-teal-300 bg-teal-500/10 border border-teal-500/20 rounded-full px-3 py-1">
                    {item.period}
                  </span>
                  <span className="font-mono text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-slate-400 mt-0.5">
                    {item.organization}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="text-xs sm:text-sm text-slate-400 flex items-start gap-2"
                    >
                      <span className="text-teal-400 mt-0.5">•</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications, Hackathons, Education & Coding Profiles */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Certifications & Hackathons */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-teal-400" />
              <h3 className="text-xl font-bold text-white">
                Certifications &amp; Hackathons
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.title}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5 hover:border-teal-400/30 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-teal-300">
                      {cred.issuer}
                    </span>
                    {cred.type === 'Hackathon' && (
                      <Trophy className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    )}
                  </div>
                  <p className="text-sm font-semibold text-white">{cred.title}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cred.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Coding Profiles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-indigo-300" />
                <h3 className="text-xl font-bold text-white">Education</h3>
              </div>

              <div className="space-y-3.5">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-teal-300">{edu.period}</span>
                      <span className="text-slate-300">{edu.score}</span>
                    </div>
                    <p className="text-sm font-semibold text-white">{edu.degree}</p>
                    <p className="text-xs text-slate-400">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Code className="w-5 h-5 text-teal-400" />
                <h3 className="text-xl font-bold text-white">Coding Profiles</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {CODING_PROFILES.map((cp) => (
                  <a
                    key={cp.name}
                    href={cp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 hover:border-teal-400/40 hover:bg-white/[0.06] transition-all group"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors">
                        {cp.name}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-teal-300" />
                    </div>
                    <p className="text-xs font-mono text-slate-400 mt-1 truncate">
                      {cp.detail}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
