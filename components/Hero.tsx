import React, { useEffect, useState } from 'react';

interface HeroProps {
  onNavigate?: (view: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Trigger entrance animations
    const timer = setTimeout(() => setIsLoaded(true), 100);

    // Parallax Scroll Handler
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden bg-[#050e17]">
      
      {/* --- PARALLAX LAYERS --- */}

      {/* Layer 1: Deep Background (Slowest - Far depth) */}
      <div 
        className="absolute inset-0 z-0 will-change-transform pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }} 
      >
          {/* 1. Base Gradient: Deep Navy to Pitch Black */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1929] via-[#06101a] to-[#020406]"></div>

          {/* 3. Micro-Noise Texture (Film Grain for Depth) */}
          <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}>
          </div>
      </div>

      {/* Layer 2: Lights (Medium Speed - Mid depth) */}
      <div 
        className="absolute inset-0 z-0 will-change-transform pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }} 
      >
          {/* 2. Volumetric Lights (Two Gold Radial Sources) */}
          {/* Top Right Source - Very Subtle Gold */}
          <div 
            className="absolute inset-0 opacity-40 mix-blend-screen"
            style={{ 
                background: 'radial-gradient(1000px 800px at 75% 10%, rgba(197,179,88,0.12), transparent 60%)'
            }}
          ></div>
          {/* Bottom Left Source - Extremely Faint Reflection */}
          <div 
            className="absolute inset-0 opacity-20 mix-blend-screen"
            style={{ 
                background: 'radial-gradient(800px 600px at 15% 90%, rgba(197,179,88,0.08), transparent 50%)'
            }}
          ></div>
      </div>

      {/* Layer 3: Grid (Fastest background layer - Near depth) */}
      <div 
        className="absolute inset-0 z-0 will-change-transform pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }} 
      >
          {/* 4. Technical Grid */}
          <div className="absolute inset-0 opacity-[0.01]" 
              style={{ 
                backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.8) 1px, transparent 1px)", 
                backgroundSize: "80px 80px"
              }}>
          </div>
      </div>

      {/* --- CONTENT --- */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full py-8 md:py-12 lg:py-16">
        <div className="flex flex-col max-w-5xl">
          
          {/* Tagline */}
          <div className={`flex items-center gap-3 mb-6 transition-all duration-1000 ease-out delay-200 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="h-[2px] w-12 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
            <p className="text-accent text-xs md:text-sm font-bold tracking-[0.25em] uppercase text-shadow-glow">
              Ingeniería • Construcción • Gerenciamiento
            </p>
          </div>

          {/* H1 Title - Enhanced: More pronounced Fade-in-up & Scaling */}
          <h1 
            className={`text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.95] mb-6 tracking-tight transition-all duration-[1200ms] ease-luxury delay-300 transform ${
                isLoaded 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-12 scale-95'
            }`}
          >
            Gestión profesional en <br className="hidden md:block" />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400 pb-2">
              obras y proyectos
              {/* Animated Accent Line - Delayed to follow text */}
              <span 
                className={`absolute -bottom-2 left-0 h-[2px] bg-accent rounded-full shadow-[0_0_20px_rgba(197,179,88,0.6)] transition-all duration-[1500ms] delay-[1200ms] ease-out ${isLoaded ? 'w-full' : 'w-0'}`}
              ></span>
            </span>
          </h1>

          {/* Description - Synchronized delay */}
          <p className={`text-gray-400 text-base md:text-xl font-light leading-relaxed max-w-4xl mb-8 border-l-2 border-accent/30 pl-8 transition-all duration-1000 delay-500 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Acompañamos obras y desarrollos con una mirada integral que combina planificación técnica, seguimiento de ejecución y control económico, para aportar orden, trazabilidad y mejores decisiones durante todo el proyecto.
          </p>

          {/* Chips - Una sola línea con máscara de scroll */}
          <div className={`relative transition-all duration-1000 delay-700 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-3 mb-10 pb-2 [mask-image:linear-gradient(to_right,white_85%,transparent)]">
            {[
              { icon: 'engineering', text: 'Gerenciamiento de obras' },
              { icon: 'tips_and_updates', text: 'Consultoría de ingeniería' },
              { icon: 'architecture', text: 'Dirección técnica' },
              { icon: 'verified', text: 'Auditoría' },
              { icon: 'payments', text: 'Gestión económica' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group glass-chip px-4 py-2 rounded-full flex items-center gap-2 flex-shrink-0 cursor-default hover:bg-white/5 hover:border-accent/40 transition-all duration-500"
              >
                <span className="material-symbols-outlined text-accent text-lg transition-transform duration-500 group-hover:rotate-12" aria-label={item.text}>
                  {item.icon}
                </span>
                <span className="text-xs font-medium tracking-wide text-white/80 group-hover:text-white whitespace-nowrap">
                  {item.text}
                </span>
              </div>
            ))}
            </div>
          </div>

          {/* Buttons - Synchronized delay */}
          <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-[900ms] ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button 
              onClick={() => {
                const element = document.getElementById('contacto');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                } else if (onNavigate) {
                  onNavigate('contact');
                }
              }} 
              className="h-12 flex items-center justify-center px-8 rounded bg-accent text-primary font-bold text-sm tracking-[0.1em] hover:bg-white active:scale-95 transition-all duration-500 ease-luxury shadow-[0_0_30px_rgba(197,179,88,0.2)] hover:shadow-[0_0_50px_rgba(197,179,88,0.5)] hover:-translate-y-1 uppercase"
            >
              Consultar un proyecto
            </button>
            {onNavigate && (
              <button 
                onClick={() => onNavigate('projects-list')} 
                className="h-12 flex items-center justify-center px-8 rounded border border-white/20 text-white font-medium text-sm tracking-[0.1em] hover:bg-white/5 hover:border-white/40 active:scale-95 transition-all duration-500 ease-luxury gap-3 hover:-translate-y-1 uppercase"
              >
                <span>Ver Portafolio</span>
                <span className="material-symbols-outlined text-sm">arrow_outward</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={`absolute bottom-10 left-0 right-0 flex justify-center z-20 animate-bounce-slow transition-opacity duration-1000 delay-[1500ms] ${isLoaded ? 'opacity-30 hover:opacity-100' : 'opacity-0'}`}>
        <span className="material-symbols-outlined text-accent text-4xl">keyboard_arrow_down</span>
      </div>
    </section>
  );
};

export default Hero;