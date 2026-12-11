import { useState } from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PHOTO_CANDIDATES = ['/profile.jpg', '/profile.jpeg', '/profile.png', '/profile.webp'];

export function About() {
  const [photoIndex, setPhotoIndex] = useState(0);
  const showPhoto = photoIndex < PHOTO_CANDIDATES.length;

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Profile Visual / Photo Card (supports profile.jpg / .jpeg / .png / .webp) */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-4 sm:p-5 relative overflow-hidden">
              <div className="aspect-[4/4.3] rounded-2xl bg-gradient-to-br from-teal-500/20 via-slate-900 to-indigo-500/25 border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
                {showPhoto ? (
                  <img
                    src={PHOTO_CANDIDATES[photoIndex]}
                    alt={PROFILE.name}
                    onError={() => setPhotoIndex((i) => i + 1)}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                ) : (
                  <div className="flex flex-col items-center text-center px-6 py-8">
                    <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-gradient-to-br from-teal-400/25 via-cyan-500/15 to-indigo-500/30 border border-teal-400/35 flex items-center justify-center shadow-2xl shadow-teal-500/10 mb-5">
                      <span className="font-mono text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-teal-300 to-indigo-300 bg-clip-text text-transparent">
                        NP
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-white">{PROFILE.name}</p>
                    <p className="text-xs font-mono text-teal-300 mt-1">
                      B.Tech CSE (AI &amp; ML) · IARE
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-slate-300">
                      <GraduationCap className="w-3.5 h-3.5 text-teal-400" />
                      <span>CGPA 8.95 · Hyderabad</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-400 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                About
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                {PROFILE.about.heading}
              </h2>
            </div>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              {PROFILE.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
              {PROFILE.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-2xl p-4 text-center sm:text-left"
                >
                  <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-teal-300 to-indigo-300 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
