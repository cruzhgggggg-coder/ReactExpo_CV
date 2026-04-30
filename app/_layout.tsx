import { Slot } from 'expo-router';
import React, { useEffect, useState } from 'react';
import './global.css';

export default function RootLayout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans antialiased bg-black text-white selection:bg-brand-primary selection:text-black overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\\'0 0 200 200\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cfilter id=\\'noiseFilter\\'%3E%3CfeTurbulence type=\\'fractalNoise\\' baseFrequency=\\'0.65\\' numOctaves=\\'3\\' stitchTiles=\\'stitch\\'/%3E%3C/filter%3E%3Crect width=\\'100%25\\' height=\\'100%25\\' filter=\\'url(%23noiseFilter)\\'/%3E%3C/svg%3E')" }}></div>
      </div>

      {/* Navbar */}
      <nav id="navbar" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 ${scrolled ? 'nav-scrolled' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-brand-primary group-hover:rotate-90 transition-transform duration-700">
                <path d="M12 2l9 4.9V17.1L12 22l-9-4.9V6.9L12 2z" />
              </svg>
              <div className="absolute inset-0 bg-brand-primary/20 blur-lg rounded-full group-hover:bg-brand-primary/40 transition-colors duration-500"></div>
            </div>
            <span className="font-display font-bold text-xl tracking-tighter uppercase">
              Luminescent Architect
            </span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            <a href="/" className="nav-link text-sm font-medium tracking-widest uppercase transition-colors hover:text-brand-primary text-white/60">Home</a>
            <a href="/projects" className="nav-link text-sm font-medium tracking-widest uppercase transition-colors hover:text-brand-primary text-white/60">Projects</a>
            <a href="/about" className="nav-link text-sm font-medium tracking-widest uppercase transition-colors hover:text-brand-primary text-white/60">About</a>
            <a href="/contact" className="nav-link text-sm font-medium tracking-widest uppercase transition-colors hover:text-brand-primary text-white/60">Contact</a>
            
            <a href="/contact" className="group relative px-7 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-primary transition-all duration-500 overflow-hidden">
              <span className="relative z-10">Hire Me</span>
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white relative w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 transition-transform duration-300">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/5 px-6 py-8 flex flex-col gap-6 md:hidden">
            <a href="/" className="text-2xl font-display font-bold uppercase tracking-widest text-white/70 hover:text-brand-primary transition-colors">Home</a>
            <a href="/projects" className="text-2xl font-display font-bold uppercase tracking-widest text-white/70 hover:text-brand-primary transition-colors">Projects</a>
            <a href="/about" className="text-2xl font-display font-bold uppercase tracking-widest text-white/70 hover:text-brand-primary transition-colors">About</a>
            <a href="/contact" className="text-2xl font-display font-bold uppercase tracking-widest text-white/70 hover:text-brand-primary transition-colors">Contact</a>
            <a href="/contact" className="mt-4 inline-block px-8 py-3 bg-brand-primary text-black text-sm font-bold uppercase tracking-widest rounded-full text-center">Hire Me</a>
          </div>
        )}
      </nav>

      <main className="relative z-10">
        <Slot />
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-black border-t border-white/6 overflow-hidden">
        <div className="py-6 border-b border-white/4 overflow-hidden">
          <div className="marquee-track text-[10rem] font-display font-black uppercase tracking-tighter text-white/10 leading-none whitespace-nowrap select-none">
            <span>Luminescent Architect ◆ Digital Craftsman ◆ Full-Stack Developer ◆ UI/UX Engineer ◆&nbsp;</span>
            <span>Luminescent Architect ◆ Digital Craftsman ◆ Full-Stack Developer ◆ UI/UX Engineer ◆&nbsp;</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto py-20 px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="col-span-1 md:col-span-5">
              <div className="flex items-center gap-3 mb-8">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7 text-brand-primary">
                  <path d="M12 2l9 4.9V17.1L12 22l-9-4.9V6.9L12 2z" />
                </svg>
                <span className="font-display font-bold text-xl tracking-tighter uppercase">
                  Luminescent Architect
                </span>
              </div>
              <p className="text-white/40 max-w-sm leading-relaxed text-sm mb-8">
                Crafting digital experiences at the intersection of light, motion, and code.
              </p>
            </div>

            <div className="col-span-1 md:col-span-3">
              <h4 className="font-display font-bold uppercase tracking-widest text-[11px] mb-8 text-white/80">Navigation</h4>
              <ul className="flex flex-col gap-4">
                <li><a href="/" className="footer-link text-white/40 hover:text-brand-primary transition-all text-sm pl-0">Home</a></li>
                <li><a href="/projects" className="footer-link text-white/40 hover:text-brand-primary transition-all text-sm pl-0">Projects</a></li>
                <li><a href="/about" className="footer-link text-white/40 hover:text-brand-primary transition-all text-sm pl-0">About</a></li>
                <li><a href="/contact" className="footer-link text-white/40 hover:text-brand-primary transition-all text-sm pl-0">Contact</a></li>
              </ul>
            </div>

            <div className="col-span-1 md:col-span-4">
              <h4 className="font-display font-bold uppercase tracking-widest text-[11px] mb-8 text-white/80">Get In Touch</h4>
              <div className="flex flex-col gap-4 text-sm">
                <p className="text-white/40">Ready to build something extraordinary?</p>
                <a href="/contact" className="inline-flex items-center gap-2 text-brand-primary font-medium hover:gap-4 transition-all duration-300">
                  Start a conversation
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/4">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-[10px] uppercase tracking-[0.3em]">
              © {new Date().getFullYear()} Luminescent Architect. All Rights Reserved.
            </p>
            <p className="text-white/20 text-[10px] uppercase tracking-[0.3em] flex items-center gap-2">
              Designed with <span className="text-brand-accent text-sm">♥</span> for the future
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
