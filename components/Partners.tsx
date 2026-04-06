import React, { useState, useEffect, useRef } from 'react';
import SEO from './SEO';

interface PartnersProps {
  isSection?: boolean;
  onNavigate?: (view: string) => void;
}

const Partners: React.FC<PartnersProps> = ({ isSection = false, onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const partners = [
    {
      name: "Ariel Bevilacqua",
      role: "Ingeniero en Construcciones",
      desc: "Ingeniero en Construcciones con experiencia en dirección y gerenciamiento de obras complejas en sectores hospitalarios, culturales, aeroportuarios e infraestructura. Su perfil combina gestión de obra, producción y lectura integral del proyecto.",
      image: "/assets/images/ariel_bevilacqua.jpg",
      linkedin: "#",
      cv: "#",
      cvId: "cv-ariel"
    },
    {
      name: "Gabriel Velásquez",
      role: "Ingeniero Civil",
      desc: "Ingeniero Civil con trayectoria en proyectos de infraestructura, vivienda, industria y obras de gran escala. Su experiencia incluye desarrollo técnico, análisis de alternativas y participación en procesos de obra complejos.",
      image: "/assets/images/gabriel_velasquez.jpg",
      linkedin: "#",
      cv: "#",
      cvId: "cv-gabriel"
    }
  ];

  return (
    <section 
      id="socios" 
      ref={sectionRef} 
      className={`relative z-30 transition-colors duration-1000 ${isSection ? 'py-32' : 'pt-44 pb-32 min-h-screen'} bg-[#050e17] overflow-hidden`}
    >
      {!isSection && (
        <SEO 
          title="Socios Fundadores" 
          description="Estructura de liderazgo de AG+ Ingenieros Asociados. Conoce a Ariel Bevilacqua y Gabriel Velásquez."
        />
      )}
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(197,179,88,0.05)_0%,_transparent_70%)]"></div>
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)', 
          backgroundSize: '50px 50px' 
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION */}
        <div className={`mb-24 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-[1px] w-8 bg-accent/40"></div>
            <span className="text-accent text-xs font-bold tracking-[0.4em] uppercase">Estructura Directiva</span>
            <div className="h-[1px] w-8 bg-accent/40"></div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-none">
            SOCIOS <span className="text-accent">FUNDADORES</span>
          </h2>
        </div>

        {/* PARTNERS GRID */}
        {!isSection ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {partners.map((partner, idx) => (
              <div 
                key={partner.name}
                className={`group relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${idx * 300}ms` }}
              >
                <div className="space-y-12">
                  {/* Visual Block - 1:1 Aspect Ratio */}
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 group-hover:border-accent/40 transition-all duration-700">
                    <img 
                      src={partner.image} 
                      alt={partner.name}
                      className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050e17] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                    
                    {/* Action Badges */}
                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                      <a 
                        href={partner.cv} 
                        id={partner.cvId}
                        className="flex items-center gap-3 px-6 py-2.5 bg-accent text-primary text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-white transition-colors duration-300"
                      >
                        <span className="material-symbols-outlined text-base">download</span>
                        CV
                      </a>
                      
                      <a 
                        href={partner.linkedin} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-accent hover:text-primary transition-all duration-300 border border-white/10"
                        title="LinkedIn Profile"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Content Block */}
                  <div className="space-y-6 flex flex-col items-center text-center">
                    <div className="space-y-1">
                      <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{partner.name}</h3>
                      <p className="text-accent font-mono text-xs uppercase tracking-[0.3em] font-bold">{partner.role}</p>
                    </div>
                    <div className="h-px w-12 bg-accent/30"></div>
                    <p className="text-gray-300 font-light leading-relaxed text-lg max-w-md">
                      {partner.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* HOME SECTION VERSION (Gateway) - NO PHOTOS, TEASER STYLE */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {partners.map((partner, idx) => (
              <div 
                key={partner.name}
                className={`p-10 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 transition-all duration-700 text-center space-y-4 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${idx * 200}ms` }}
              >
                <div className="w-16 h-16 bg-accent/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/20 group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                   <span className="material-symbols-outlined text-3xl">engineering</span>
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">{partner.name}</h3>
                <p className="text-accent font-mono text-[10px] uppercase tracking-[0.3em] font-bold">{partner.role}</p>
                <div className="h-[1px] w-8 bg-accent/30 mx-auto group-hover:w-16 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        )}

        {/* BOTTOM CALLOUT / NAVIGATION */}
        {isSection && (
          <div className={`mt-24 text-center transition-all duration-1000 delay-[1000ms] ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <button 
              onClick={() => onNavigate?.('partners')}
              className="group flex flex-col items-center gap-4 mx-auto"
            >
              <span className="text-accent text-[10px] uppercase tracking-[0.5em] group-hover:text-white transition-colors">Ver perfiles directivos</span>
              <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-700">
                <span className="material-symbols-outlined">group</span>
              </div>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default Partners;