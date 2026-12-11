import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Layers,
  X,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['All', 'AI & ML', 'Cloud & Agents', 'Full Stack'];

export function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  const filtered =
    activeTab === 'All'
      ? showAll
        ? PROJECTS
        : PROJECTS.filter((p) => p.featured)
      : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Header + Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-400">
              Things I&apos;ve built
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              A few things I&apos;ve built — from AI models to cloud &amp; full-stack apps.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Project Categories"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab;
              const count =
                tab === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === tab).length;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-teal-400 text-slate-950 font-semibold shadow-lg shadow-teal-500/20'
                      : 'glass-panel text-slate-300 hover:text-white hover:border-teal-400/35'
                  }`}
                >
                  {tab}{' '}
                  <span className={active ? 'text-slate-800' : 'text-slate-500'}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group relative glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-400/40 hover:shadow-[0_24px_60px_-15px_rgba(20,184,166,0.22),0_0_30px_-10px_rgba(99,102,241,0.18)]"
            >
              {/* Subtle card-wide hover spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-400/[0.06] via-transparent to-indigo-500/[0.08] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div className="relative space-y-5">
                {/* Ambient gradient header banner matching friend's card aesthetic */}
                <div
                  className={`relative h-32 sm:h-36 rounded-2xl bg-[#090e1a]/90 border border-white/10 group-hover:border-white/20 overflow-hidden p-4 flex flex-col justify-between transition-colors duration-300`}
                >
                  {/* Dual teal + purple glowing orbs that brighten & expand on card hover */}
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 w-36 h-28 rounded-full bg-teal-400/25 blur-2xl opacity-75 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 pointer-events-none" />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 w-36 h-28 rounded-full bg-indigo-500/30 blur-2xl opacity-75 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 pointer-events-none" />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="rounded-full bg-slate-950/70 backdrop-blur-md border border-white/10 px-3 py-1 text-[11px] font-mono text-slate-200">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-teal-400/15 border border-teal-400/30 px-3 py-1 text-[11px] font-mono font-medium text-teal-200 group-hover:bg-teal-400/25 transition-colors">
                      {project.metricBadge}
                    </span>
                  </div>

                  <div className="relative flex items-center gap-2 text-xs font-mono text-slate-300/90 group-hover:text-white transition-colors">
                    <Cpu className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                    <span className="truncate">{project.subtitle}</span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left inline-flex items-center gap-2 cursor-pointer"
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-teal-300 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-teal-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </button>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/[0.04] border border-white/10 group-hover:border-white/20 px-2.5 py-1 text-xs font-mono text-slate-300 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="rounded-full bg-white/[0.04] border border-white/10 px-2.5 py-1 text-xs font-mono text-slate-400">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="relative pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-teal-300 hover:text-teal-200 transition-colors cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  View Case Study
                </button>

                <div className="flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full glass-panel px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-200 group-hover:border-teal-400/40 hover:text-teal-300 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Show More / Fewer Toggle on All Tab */}
        {activeTab === 'All' && PROJECTS.length > 6 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full glass-panel px-6 py-3 text-sm font-medium text-slate-200 hover:text-teal-300 hover:border-teal-400/40 transition-all"
            >
              {showAll ? (
                <>
                  Show Featured 6
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Explore All {PROJECTS.length} Projects
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="glass-card rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-6 border border-teal-400/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-teal-400/15 border border-teal-400/30 px-3 py-0.5 text-xs font-mono text-teal-300">
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-0.5 text-xs font-mono text-slate-300">
                    {selectedProject.metricBadge}
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="text-2xl sm:text-3xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-mono text-slate-400">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="rounded-full p-2 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-300 leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="space-y-4">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                <p className="text-xs font-mono uppercase tracking-wider text-teal-400">
                  Problem Solved
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedProject.problem}
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                <p className="text-xs font-mono uppercase tracking-wider text-indigo-300">
                  System Architecture
                </p>
                <p className="text-xs sm:text-sm font-mono text-slate-200 leading-relaxed">
                  {selectedProject.architecture}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Key Engineering Highlights
                </p>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Full Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 text-xs font-mono text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass-panel px-5 py-2.5 text-sm font-medium text-white hover:border-teal-400/40 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Live Demo
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:brightness-105 transition-all"
              >
                <Github className="w-4 h-4" />
                View Repository
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
