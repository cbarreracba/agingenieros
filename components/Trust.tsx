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
    { label: 'Años de experiencia', value: '30+', suffix: 'Años' },
    { label: 'Obras gestionadas', value: '60+', suffix: 'Proyectos' },
    { label: 'Superficie ejecutada', value: '1M+', suffix: 'M2' },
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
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
          <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed border-t border-white/5 pt-8">
            Aseguramos la trazabilidad técnica y el rigor económico financiero en cada etapa. Respaldamos proyectos de gran escala con un método probado y un enfoque orientado a resultados.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Trust;
