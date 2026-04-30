import React, { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Add animations or three.js initialization here if needed
  }, []);

  return (
    <div className="relative pt-20 overflow-hidden min-h-screen bg-black text-white selection:bg-brand-primary selection:text-black font-sans">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
        <div id="hero-3d-container" className="absolute inset-0 z-0"></div>
        <div id="comet-container" className="absolute inset-0 z-1 pointer-events-none"></div>
        <div className="absolute inset-0 z-2 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div>
            <span className="hero-badge inline-block px-6 py-2 glass-premium rounded-full text-[10px] font-bold uppercase tracking-[0.4em] text-brand-primary mb-10">
              Digital Architect & Designer
            </span>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter mb-10 leading-[0.85] uppercase">
              LUMINESCENT<br />
              <span className="text-gradient-blue" style={{ filter: 'drop-shadow(0 0 40px rgba(0, 242, 255, 0.5)) drop-shadow(0 0 80px rgba(0, 168, 255, 0.3))' }}>ARCHITECT</span>
            </h1>

            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-14 leading-relaxed font-light">
              Creating immersive digital environments where aesthetics meet high-performance engineering.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a href="/projects" className="group relative px-10 py-4 bg-brand-primary text-black font-bold uppercase tracking-widest rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,242,255,0.4)] hover:scale-105">
                <span className="relative z-10 flex items-center gap-3 text-sm">
                  View Portfolio
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </a>
              <a href="/about" className="group px-10 py-4 glass-premium rounded-full font-bold uppercase tracking-widest text-sm hover:border-white/20 transition-all duration-500">
                <span className="relative z-10 flex items-center gap-3">
                  The Process
                  <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10">
          <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-white/30">Scroll to explore</span>
          <div className="relative w-5 h-8 rounded-full border border-white/20">
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1 h-2 rounded-full bg-brand-primary animate-bounce"></div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden py-8 border-y border-white/4">
        <div className="marquee-track text-4xl md:text-5xl font-display font-black uppercase tracking-tighter text-white/12 leading-none whitespace-nowrap">
          <span>Laravel ◆ React ◆ Vue.js ◆ TypeScript ◆ Three.js ◆ Tailwind ◆ Node.js ◆ PostgreSQL ◆ Docker ◆ AWS ◆&nbsp;</span>
          <span>Laravel ◆ React ◆ Vue.js ◆ TypeScript ◆ Three.js ◆ Tailwind ◆ Node.js ◆ PostgreSQL ◆ Docker ◆ AWS ◆&nbsp;</span>
        </div>
      </div>

      <section className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-brand-primary font-mono text-[10px] uppercase tracking-[0.5em] mb-6 block">Core Principles</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase">
              Built on <span className="text-gradient-blue">Excellence</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="feature-card glass-premium p-10 rounded-4xl group cursor-default" style={{ '--card-accent': 'var(--brand-primary)' } as React.CSSProperties}>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-brand-primary/10 flex items-center justify-center rounded-2xl mb-8 group-hover:bg-brand-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,242,255,0.15)]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7 text-brand-primary">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </div>
                <h3 className="text-xl font-display font-bold uppercase tracking-widest mb-4 group-hover:text-brand-primary transition-colors duration-500">Aesthetic Precision</h3>
                <p className="text-white/40 leading-relaxed text-sm">Every pixel is placed with intentionality, ensuring a visual harmony that resonates with modern digital sensibilities.</p>
              </div>
            </div>

            <div className="feature-card glass-premium p-10 rounded-4xl group cursor-default" style={{ '--card-accent': 'var(--brand-secondary)' } as React.CSSProperties}>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-brand-secondary/10 flex items-center justify-center rounded-2xl mb-8 group-hover:bg-brand-secondary/20 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(112,0,255,0.15)]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7 text-brand-secondary">
                    <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polyline>
                  </svg>
                </div>
                <h3 className="text-xl font-display font-bold uppercase tracking-widest mb-4 group-hover:text-brand-secondary transition-colors duration-500">High Performance</h3>
                <p className="text-white/40 leading-relaxed text-sm">Optimized for speed and fluid interactions, bridging the gap between heavy visuals and seamless user experience.</p>
              </div>
            </div>

            <div className="feature-card glass-premium p-10 rounded-4xl group cursor-default" style={{ '--card-accent': 'var(--brand-accent)' } as React.CSSProperties}>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-brand-accent/10 flex items-center justify-center rounded-2xl mb-8 group-hover:bg-brand-accent/20 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(255,0,153,0.15)]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7 text-brand-secondary">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-display font-bold uppercase tracking-widest mb-4 group-hover:text-brand-secondary transition-colors duration-500">Robust Architecture</h3>
                <p className="text-white/40 leading-relaxed text-sm">Built on solid foundations that scale, ensuring your digital presence remains future-proof and resilient.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="relative py-32 px-6 z-10 cta-section">
        <div className="max-w-7xl mx-auto">
          <div className="relative p-16 md:p-28 glass-premium rounded-[3rem] overflow-hidden text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-accent/5 pointer-events-none"></div>
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-brand-primary/5 rounded-full blur-[100px] animate-pulse pointer-events-none"></div>
            <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-brand-secondary/5 rounded-full blur-[80px] animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>

            <div className="relative z-10">
              <span className="inline-block text-[9px] font-mono uppercase tracking-[0.5em] text-brand-primary/60 mb-8">Let's Collaborate</span>
              <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 uppercase leading-[0.85]">
                Ready to build the <br /><span className="text-gradient-blue">Future?</span>
              </h2>
              <p className="text-lg text-white/40 max-w-xl mx-auto mb-14 leading-relaxed">
                Let's collaborate on your next digital masterpiece.
                Currently accepting new architectural commissions.
              </p>
              <a href="/contact" className="group inline-flex items-center gap-4 px-12 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-brand-primary hover:scale-105 transition-all duration-500 hover:shadow-[0_0_50px_rgba(0,242,255,0.3)]">
                <span className="flex items-center gap-3">
                  Start a Project
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 group-hover:translate-x-1 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
