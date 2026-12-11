import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'What I work with', href: '#skills' },
  { label: "Things I've built", href: '#projects' },
  { label: 'Experience', href: '#experience' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-4xl rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-2xl shadow-black/50 border-white/15'
            : 'glass-panel border-white/10'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            className="font-mono text-sm sm:text-base font-semibold tracking-wider text-white hover:text-teal-300 transition-colors shrink-0"
          >
            {PROFILE.brand}
          </a>

          <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-teal-300 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center rounded-full bg-white/10 hover:bg-teal-500/20 border border-white/10 hover:border-teal-400/40 px-4 py-1.5 text-sm font-medium text-teal-300 transition-all whitespace-nowrap"
            >
              Let&apos;s talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-2 pb-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl text-sm text-slate-300 hover:text-teal-300 hover:bg-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 px-3 py-2 rounded-xl text-sm font-medium text-teal-300 bg-teal-500/10 border border-teal-500/20 text-center"
            >
              Let&apos;s talk
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
