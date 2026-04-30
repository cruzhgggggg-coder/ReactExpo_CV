import React from 'react';

const DUMMY_PROJECTS = [
  {
    title: 'Cyberpunk E-Commerce',
    description: 'A fully immersive 3D shopping experience built with React Three Fiber and Next.js.',
    category: 'E-Commerce',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Neon Analytics Dashboard',
    description: 'Real-time data visualization platform for high-frequency trading firms.',
    category: 'SaaS',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Aura Virtual Reality',
    description: 'Landing page for an upcoming VR headset with interactive scroll animations.',
    category: 'Landing Page',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Quantum Fintech',
    description: 'Secure, ultra-fast banking application with biometric authentication.',
    category: 'Fintech',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop',
  }
];

export default function ProjectsPage() {
  return (
    <div className="relative pt-32 pb-24 px-6 overflow-hidden min-h-screen">
      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <header className="mb-20">
          <span className="text-brand-primary font-mono text-[10px] uppercase tracking-[0.5em] mb-6 block">
            Portfolio
          </span>
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-[0.85]">
              Architectural <br /><span className="text-gradient-blue">Works</span>
            </h1>
            <p className="text-white/30 max-w-sm text-right leading-relaxed text-sm">
              A curated selection of digital architectures, each crafted with precision and purpose.
            </p>
          </div>
        </header>

        {/* Animated divider */}
        <div className="animated-divider mb-16"></div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {DUMMY_PROJECTS.map((project, index) => (
            <div key={index} className="project-card group cursor-pointer relative">
              {/* Image */}
              <div className="relative aspect-4/5 md:aspect-video overflow-hidden bg-white/5 rounded-4xl mb-10 shadow-2xl">
                <div data-tilt-glow></div>

                {/* Project number */}
                <span className="project-index font-display">{String(index + 1).padStart(2, '0')}</span>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/5 transition-colors duration-700 z-10 pointer-events-none"></div>

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                />

                {/* Overlay with view button */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-10 z-20">
                  <div className="flex items-center gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-300">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/60 block mb-1">Explore</span>
                      <span className="text-sm font-bold uppercase tracking-wide text-white">View Project</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="project-info flex justify-between items-end px-4">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-4 py-1.5 glass-premium rounded-full text-[9px] font-bold uppercase tracking-[0.3em] text-brand-primary border border-brand-primary/20">
                      {project.category}
                    </span>
                    <span className="text-white/20 font-mono text-[10px] tracking-widest">{project.year}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tighter group-hover:text-brand-primary transition-colors duration-500">
                    {project.title}
                  </h2>
                  <p className="text-white/30 mt-4 max-w-md leading-relaxed text-sm group-hover:text-white/50 transition-colors duration-500">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
