import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { PROFILE } from './data/portfolio';

export function App() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 relative overflow-x-hidden">
      {/* Ambient Radial Glows & Subtle Dot Grid */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-mesh-grid opacity-70" />
        <div className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-teal-500/15 blur-[130px] animate-pulse-glow" />
        <div className="absolute top-[28%] -right-40 w-[36rem] h-[36rem] rounded-full bg-indigo-600/15 blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <footer className="border-t border-white/10 py-10 px-4 sm:px-6 mt-8">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
            <p className="text-center sm:text-left">
              Built with curiosity, engineered with rigor, refined with every iteration.
            </p>
            <p className="font-mono text-slate-500">
              &copy; {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
