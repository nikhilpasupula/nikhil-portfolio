import { Brain, Cloud, Code2, Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const ACCENT_MAP = {
  teal: {
    icon: Brain,
    badge: 'bg-teal-500/10 text-teal-300 border-teal-500/25',
    chip: 'hover:border-teal-400/40 hover:text-teal-200',
  },
  indigo: {
    icon: Cloud,
    badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
    chip: 'hover:border-indigo-400/40 hover:text-indigo-200',
  },
  emerald: {
    icon: Layers,
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    chip: 'hover:border-emerald-400/40 hover:text-emerald-200',
  },
  sky: {
    icon: Code2,
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
    chip: 'hover:border-sky-400/40 hover:text-sky-200',
  },
} as const;

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-400">
            What I work with
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            The stack adapts. The engineering rigor stays.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => {
            const theme = ACCENT_MAP[group.accent];
            const Icon = theme.icon;

            return (
              <div key={group.title} className="glass-card rounded-3xl p-6 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{group.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{group.subtitle}</p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${theme.badge} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full bg-white/[0.04] border border-white/10 px-3 py-1.5 text-xs sm:text-sm text-slate-200 transition-colors ${theme.chip}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
