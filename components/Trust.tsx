import React, { useState, useEffect, useRef } from 'react';

const Trust: React.FC = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const stats = [
    { label: 'Años de Experiencia', value: '15+', suffix: 'AÑOS' },
    { label: 'Obras Gestionadas', value: '50+', suffix: 'PROYECTOS' },
    { label: 'Superficie Auditada', value: '250k', suffix: 'M2' },
    { label: 'Precisión Económica', value: '99%', suffix: 'CONTROL' },
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 bg-[#050e17] border-y border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(197,179,88,0.1) 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className={`text-center space-y-2 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <p className="text-accent font-mono text-xs uppercase tracking-[0.3em] font-bold">{stat.label}</p>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl md:text-6xl font-bold text-white tracking-tighter">{stat.value}</span>
                <span className="text-[10px] text-gray-500 font-mono tracking-widest">{stat.suffix}</span>
              </div>
              <div className="h-[1px] w-8 bg-accent/20 mx-auto mt-4"></div>
            </div>
          ))}
        </div>

        {/* Brand Authority Text */}
        <div className={`mt-24 text-center max-w-4xl mx-auto transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed italic">
            "Aseguramos la trazabilidad técnica y el rigor financiero en cada etapa, brindando el respaldo que los grandes desarrollos requieren."
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-white/10"></span>
            <span className="text-accent text-[10px] font-bold uppercase tracking-[0.4em]">Respaldo AG+</span>
            <span className="h-px w-12 bg-white/10"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;
