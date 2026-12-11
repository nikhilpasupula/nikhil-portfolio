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
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Circular Profile Photo with Soft Backlight Glow (matching friend's About UI) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              {/* Backlight brightness halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-teal-400/45 via-cyan-300/25 to-indigo-500/35 blur-3xl opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-teal-300/40 via-white/15 to-indigo-400/40 blur-md opacity-70 pointer-events-none"
              />

              {/* Circular portrait frame */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-white/25 shadow-[0_0_60px_rgba(45,212,191,0.22)] bg-slate-900 flex items-center justify-center">
                {showPhoto ? (
                  <img
                    src={PHOTO_CANDIDATES[photoIndex]}
                    alt={PROFILE.name}
                    onError={() => setPhotoIndex((i) => i + 1)}
                    className="w-full h-full object-cover object-[50%_18%] brightness-105 contrast-105 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex flex-col items-center text-center px-6">
                    <span className="font-mono text-5xl font-bold bg-gradient-to-r from-teal-300 to-indigo-300 bg-clip-text text-transparent">
                      NP
                    </span>
                    <p className="text-sm font-semibold text-white mt-2">{PROFILE.name}</p>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-300">
                      <GraduationCap className="w-3.5 h-3.5 text-teal-400" />
                      <span>CGPA 8.95 · IARE</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Simple, Concise Narrative */}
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

            <div className="space-y-3.5 text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              {PROFILE.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2 max-w-xl">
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
