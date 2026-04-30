import React from 'react';

const DUMMY_PROFILE = {
  years_exp: '3',
  projects_count: '20',
  photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
  name: 'Luminescent Architect',
  location: 'Jakarta',
};

const DUMMY_SKILLS = [
  { name: 'React Native & Expo', description: 'Cross-platform mobile apps', proficiency_level: 'Expert', proficiency: 95 },
  { name: 'Laravel & PHP', description: 'Robust backend systems', proficiency_level: 'Expert', proficiency: 90 },
  { name: 'Tailwind CSS', description: 'Modern styling', proficiency_level: 'Advanced', proficiency: 85 },
  { name: 'Three.js & WebGL', description: 'Interactive 3D experiences', proficiency_level: 'Advanced', proficiency: 80 }
];

const DUMMY_EXPERIENCES = [
  {
    is_current: true,
    type: 'work',
    title: 'Senior Frontend Engineer',
    company: 'Tech Innovators Inc.',
    location: 'Jakarta',
    date_range: '2023 - Present',
    duration: '1 yr',
    description: 'Leading the frontend architecture for high-traffic SaaS applications.',
    highlights: ['Migrated legacy dashboard to React', 'Improved performance by 40%']
  },
  {
    is_current: false,
    type: 'work',
    title: 'Full-Stack Developer',
    company: 'Creative Agency X',
    location: 'Remote',
    date_range: '2021 - 2023',
    duration: '2 yrs',
    description: 'Developed award-winning digital experiences for international clients.',
    highlights: ['Built 10+ Laravel/React projects', 'Mentored junior developers']
  }
];

const DUMMY_TESTIMONIALS = [
  {
    stars: '★★★★★',
    content: "The level of detail and structural integrity in their code is unmatched. A true digital craftsman.",
    name: 'Sarah Jenkins',
    title: 'CTO',
    company: 'TechFlow'
  },
  {
    stars: '★★★★★',
    content: "Working with them was a breeze. They understood our vision perfectly and executed it flawlessly.",
    name: 'Michael Chen',
    title: 'Founder',
    company: 'StartupX'
  }
];

export default function AboutPage() {
  return (
    <div className="relative pt-32 pb-24 px-6 overflow-hidden min-h-screen">
      <div className="relative max-w-7xl mx-auto z-10">
        
        {/* HERO SECTION */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 mb-40">
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <span className="text-brand-primary font-mono text-[10px] uppercase tracking-[0.5em] mb-8 block">
              The Digital Architect
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter uppercase mb-12 leading-[0.85]">
              Designing the <br />
              <span className="text-gradient-blue" style={{ filter: 'drop-shadow(0 0 30px rgba(0, 242, 255, 0.4))' }}>Invisible</span>
            </h1>
            <p className="text-lg md:text-xl text-white/50 leading-relaxed mb-14 max-w-2xl font-light">
              I specialize in crafting immersive digital environments where human intuition meets architectural precision.
              My philosophy is simple: <span className="text-white font-medium italic">digital structures should be as enduring and intentional as physical ones.</span>
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:flex md:flex-wrap gap-10 md:gap-14">
              <div className="group cursor-default">
                <h4 className="text-brand-primary font-display font-bold text-5xl md:text-6xl mb-2 group-hover:scale-110 transition-transform duration-500">{DUMMY_PROFILE.years_exp}+</h4>
                <p className="text-white/25 text-[9px] uppercase tracking-[0.4em] font-bold">Years Experience</p>
              </div>
              <div className="group cursor-default">
                <h4 className="text-brand-secondary font-display font-bold text-5xl md:text-6xl mb-2 group-hover:scale-110 transition-transform duration-500">{DUMMY_PROFILE.projects_count}+</h4>
                <p className="text-white/25 text-[9px] uppercase tracking-[0.4em] font-bold">Projects Built</p>
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative group w-full max-w-md">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 rounded-[40px] blur-3xl opacity-20 group-hover:opacity-50 transition-opacity duration-1000"></div>

              <div className="relative aspect-square glass-premium rounded-[40px] overflow-hidden p-2 md:p-4">
                <div className="absolute inset-0 bg-black/20 z-10 transition-opacity duration-700 group-hover:opacity-0 pointer-events-none rounded-[32px]"></div>

                <img
                  src={DUMMY_PROFILE.photo_url}
                  alt={DUMMY_PROFILE.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-[32px] grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />

                {/* Decorative Elements */}
                <div className="absolute top-8 right-8 z-20 pointer-events-none">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 text-brand-primary animate-[spin_10s_linear_infinite] opacity-40">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                </div>
                <div className="absolute bottom-8 left-8 z-20 pointer-events-none">
                  <div className="glass-premium px-5 py-2.5 rounded-full">
                    <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/70">Based in {DUMMY_PROFILE.location}</span>
                  </div>
                </div>

                <div className="absolute top-8 left-8 z-20 pointer-events-none">
                  <div className="flex items-center gap-2 glass-premium px-4 py-2 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.6)]"></span>
                    <span className="text-[8px] font-mono uppercase tracking-[0.3em] text-white/60">Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ANIMATED DIVIDER */}
        <div className="animated-divider mb-40"></div>

        {/* CORE PRINCIPLES — BENTO GRID */}
        <div className="mb-40">
          <div className="text-center mb-20">
            <span className="text-brand-primary font-mono text-[10px] uppercase tracking-[0.5em] mb-6 block">Core Values</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase">
              What <span className="text-gradient-blue">Drives</span> Me
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="feature-card glass-premium p-12 rounded-4xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl rounded-full group-hover:bg-brand-primary/10 transition-colors pointer-events-none"></div>
                <div className="w-14 h-14 text-brand-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest mb-6 group-hover:text-brand-primary transition-colors duration-500">Structural Integrity</h3>
                <p className="text-white/40 leading-relaxed">
                  Code is my foundation. I architect clean, scalable, and performant systems that stand the test of time and traffic.
                </p>
              </div>
            </div>

            <div className="feature-card glass-premium p-12 rounded-4xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/5 blur-3xl rounded-full group-hover:bg-brand-secondary/10 transition-colors pointer-events-none"></div>
                <div className="w-14 h-14 text-brand-secondary mb-8 group-hover:scale-110 transition-transform duration-500">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
                    <rect x="9" y="9" width="6" height="6" />
                    <line x1="9" y1="1" x2="9" y2="4" />
                    <line x1="15" y1="1" x2="15" y2="4" />
                    <line x1="9" y1="20" x2="9" y2="23" />
                    <line x1="15" y1="20" x2="15" y2="23" />
                    <line x1="20" y1="9" x2="23" y2="9" />
                    <line x1="20" y1="15" x2="23" y2="15" />
                    <line x1="1" y1="9" x2="4" y2="9" />
                    <line x1="1" y1="15" x2="4" y2="15" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest mb-6 group-hover:text-brand-secondary transition-colors duration-500">Neural UX</h3>
                <p className="text-white/40 leading-relaxed">
                  Interfaces that feel like an extension of the mind. I focus on cognitive load reduction and intuitive motion flow.
                </p>
              </div>
            </div>

            <div className="feature-card glass-premium p-12 rounded-4xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 blur-3xl rounded-full group-hover:bg-brand-accent/10 transition-colors pointer-events-none"></div>
                <div className="w-14 h-14 text-brand-accent mb-8 group-hover:scale-110 transition-transform duration-500">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest mb-6 group-hover:text-brand-accent transition-colors duration-500">Global Reach</h3>
                <p className="text-white/40 leading-relaxed">
                  Designing for a connected world. My architectures are inclusive, accessible, and culturally resonant.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* EXPERTISE SECTION */}
        <div className="mb-40">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-brand-primary font-mono text-[10px] uppercase tracking-[0.5em] mb-6 block">Expertise</span>
              <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none">
                Technical <br /><span className="text-gradient-blue">Mastery</span>
              </h2>
            </div>
            <p className="text-white/30 max-w-sm text-right leading-relaxed text-sm">
              A curated stack of technologies and methodologies refined over years of professional practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DUMMY_SKILLS.map((skill, index) => (
              <div key={index} className="group glass-premium rounded-2xl p-6 hover:border-white/20 transition-all duration-500">
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-base tracking-wide group-hover:text-brand-primary transition-colors duration-300">{skill.name}</h4>
                      <p className="text-white/30 text-xs mt-1">{skill.description}</p>
                    </div>
                    <span className={`text-[9px] font-mono uppercase tracking-widest px-3 py-1 rounded-full ${skill.proficiency_level === 'Expert' ? 'bg-brand-primary/10 text-brand-primary' : 'bg-brand-secondary/10 text-brand-secondary'}`}>
                      {skill.proficiency_level}
                    </span>
                  </div>
                  <div className="relative h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="absolute left-0 top-0 h-full rounded-full transition-all duration-1000 group-hover:opacity-100 opacity-60"
                      style={{
                        width: `${skill.proficiency}%`,
                        background: 'linear-gradient(90deg, #00f2ff, #7000ff)'
                      }}></div>
                  </div>
                  <div className="flex justify-end mt-1.5">
                    <span className="text-[9px] font-mono text-white/20">{skill.proficiency}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EXPERIENCE TIMELINE */}
        <div className="mb-40">
          <div className="text-center mb-20">
            <span className="text-brand-primary font-mono text-[10px] uppercase tracking-[0.5em] mb-6 block">Career Path</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase">
              The <span className="text-gradient-blue">Journey</span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/5 md:-translate-x-1/2"></div>
            <div className="flex flex-col gap-12">
              {DUMMY_EXPERIENCES.map((exp, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full border-2 md:-translate-x-1/2 -translate-y-1/2 ${exp.is_current ? 'bg-brand-primary border-brand-primary shadow-[0_0_12px_rgba(0,242,255,0.5)]' : 'bg-white/10 border-white/20'}`}></div>

                  <div className={`ml-16 md:ml-0 md:w-5/12 ${i % 2 === 0 ? 'md:mr-auto md:pr-16' : 'md:ml-auto md:pl-16'}`}>
                    <div className="glass-premium p-8 rounded-3xl group hover:border-white/20 transition-all duration-500">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className={`text-[9px] font-mono uppercase tracking-widest px-3 py-1 rounded-full ${exp.type === 'work' ? 'bg-brand-primary/10 text-brand-primary' : 'bg-brand-secondary/10 text-brand-secondary'}`}>
                              {exp.type === 'work' ? 'Work' : 'Education'}
                            </span>
                            {exp.is_current && (
                              <span className="text-[9px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-green-500/10 text-green-400 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                Current
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-lg mt-2 group-hover:text-brand-primary transition-colors duration-300">{exp.title}</h4>
                          <p className="text-white/50 text-sm">{exp.company} · {exp.location}</p>
                        </div>
                      </div>
                      <p className="text-white/20 text-[10px] font-mono uppercase tracking-widest mb-4">{exp.date_range} · {exp.duration}</p>
                      <p className="text-white/40 text-sm leading-relaxed mb-4">{exp.description}</p>
                      <ul className="flex flex-col gap-2">
                        {exp.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-white/30">
                            <span className="text-brand-primary mt-0.5">▸</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TESTIMONIALS */}
        <div className="mb-40">
          <div className="text-center mb-20">
            <span className="text-brand-primary font-mono text-[10px] uppercase tracking-[0.5em] mb-6 block">Social Proof</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase">
              What Clients <span className="text-gradient-blue">Say</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DUMMY_TESTIMONIALS.map((testimonial, i) => (
              <div key={i} className="glass-premium p-8 rounded-3xl group hover:border-white/20 transition-all duration-500 flex flex-col">
                <div className="relative z-10 flex flex-col h-full">
                  <div className="text-brand-primary text-lg mb-6 tracking-wider">{testimonial.stars}</div>
                  <blockquote className="text-white/60 leading-relaxed text-sm flex-1 mb-6 italic">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-sm">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{testimonial.name}</div>
                      <div className="text-white/30 text-[10px] uppercase tracking-widest">{testimonial.title} @ {testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PHILOSOPHY SECTION */}
        <section className="relative py-32 text-center overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none select-none">
            <h2 className="text-[25vw] font-display font-black uppercase tracking-tighter leading-none">
              Vision
            </h2>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-brand-primary font-mono text-[9px] uppercase tracking-[0.6em] mb-14">The Philosophy</h2>
            <blockquote className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight leading-tight mb-14">
              "We shape our digital structures; thereafter they shape our <span className="text-gradient-blue" style={{ filter: 'drop-shadow(0 0 20px rgba(0, 242, 255, 0.4))' }}>perception of reality</span>."
            </blockquote>
            <div className="animated-divider w-32 mx-auto"></div>
          </div>
        </section>

      </div>
    </div>
  );
}
