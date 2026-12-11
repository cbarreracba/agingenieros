import React, { useState, useEffect, useRef } from 'react';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

interface PartnersProps {
  isSection?: boolean;
  onNavigate?: (view: string) => void;
  onPartnerCVSelect?: (partnerId: string) => void;
}

const Partners: React.FC<PartnersProps> = ({ isSection = false, onNavigate, onPartnerCVSelect }) => {
  const [isVisible, setIsVisible] = useState(!isSection);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSection) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.02 }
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
      image: "/assets/images/ariel.webp",
      avatar: "/assets/images/c1.webp",
      linkedin: "#",
      cv: "#",
      cvId: "ariel"
    },
    {
      name: "Gabriel Velásquez",
      role: "Ingeniero Civil",
      desc: "Ingeniero Civil con trayectoria en proyectos de infraestructura, vivienda, industria y obras de gran escala. Su experiencia incluye desarrollo técnico, análisis de alternativas y participación en procesos de obra complejos.",
      image: "/assets/images/gabriel.webp",
      avatar: "/assets/images/c2.webp",
      linkedin: "#",
      cv: "#",
      cvId: "gabriel"
    }
  ];

  const Heading = isSection ? 'h2' : 'h1';
  const PartnerHeading = isSection ? 'h3' : 'h2';

  return (
    <section 
      id="socios" 
      ref={sectionRef} 
      className={`relative z-30 transition-colors duration-1000 ${isSection ? 'py-32' : 'pt-44 pb-32 min-h-screen'} bg-[#050e17] overflow-hidden`}
    >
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
        <div className={`mb-20 text-center transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Heading className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6 uppercase">
            Socios <span className="text-accent">fundadores</span>
          </Heading>
          <div className="h-1 w-20 bg-accent mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Liderazgo gerencial con más de 30 años de trayectoria en ingeniería civil, infraestructura y desarrollos inmobiliarios de alta complejidad.
          </p>
        </div>

        {/* PARTNERS GRID */}
        {!isSection ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32 max-w-5xl mx-auto">
            {partners.map((partner, idx) => (
              <div 
                key={partner.name}
                className={`group relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${idx * 300}ms` }}
              >
                <div className="space-y-8 max-w-[420px] mx-auto">
                  {/* Visual Block - 4:5 Aspect Ratio */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 group-hover:border-accent/40 transition-all duration-700">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[center_20%] transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050e17] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                    {/* Action Badges */}
                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-center">
                      <a
                        href={getHrefForView('cv', partner.cvId)}
                        onClick={(e) => {
                          if (onPartnerCVSelect && isPlainLeftClick(e)) {
                            e.preventDefault();
                            onPartnerCVSelect(partner.cvId);
                          }
                        }}
                        className="btn btn-primary group"
                      >
                        <span aria-hidden="true" className="material-symbols-outlined text-base">description</span>
                        Ver CV Profesional
                      </a>
                    </div>
                  </div>

                  {/* Content Block */}
                  <div className="space-y-6 flex flex-col items-center text-center">
                    <div className="space-y-1">
                      <PartnerHeading className="text-3xl md:text-4xl font-bold text-white tracking-tight">{partner.name}</PartnerHeading>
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
          /* HOME SECTION VERSION (Gateway) - RICH TEASER STYLE */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {partners.map((partner, idx) => (
              <div 
                key={partner.name}
                className={`group p-8 md:p-10 bg-[#081e30] border border-white/5 rounded-3xl transition-all duration-700 hover:border-accent/40 shadow-xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-start text-left ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${idx * 200}ms` }}
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-accent/50 transition-all duration-500 flex-shrink-0 grayscale group-hover:grayscale-0 mx-auto md:mx-0">
                  <img src={partner.avatar || partner.image} alt={partner.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 flex flex-col items-center md:items-start">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-accent transition-colors text-center md:text-left">{partner.name}</h3>
                  <p className="text-accent font-mono text-[12px] font-bold uppercase tracking-[0.2em] mb-4 text-center md:text-left">{partner.role}</p>

                  <p className="text-gray-400 text-sm font-light leading-relaxed mb-6 line-clamp-3 text-center md:text-left">
                    {partner.desc}
                  </p>

                  <div className="mt-auto flex items-center justify-center md:justify-start w-full">
                    <a
                      href={getHrefForView('partners')}
                      onClick={(e) => {
                        if (onNavigate && isPlainLeftClick(e)) {
                          e.preventDefault();
                          onNavigate('partners');
                        }
                      }}
                      className="btn btn-tertiary btn-block group"
                    >
                      <div className="absolute inset-0 bg-accent translate-y-[101%] group-hover:translate-y-0 transition-transform duration-700 opacity-10"></div>
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Ver perfil completo <span aria-hidden="true" className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}


      </div>
    </section>
  );
};

export default Partners;