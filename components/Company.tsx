import React, { useState, useEffect, useRef } from 'react';
import SEO from './SEO';

interface CompanyProps {
  isSection?: boolean;
  onNavigate?: (view: string) => void;
}

const Company: React.FC<CompanyProps> = ({ isSection = false, onNavigate }) => {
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

  // --- AREA DATA ---
  const areas = [
    { title: 'Obras', icon: 'construction', desc: 'Coordinación y control de ejecución.' },
    { title: 'Ingeniería', icon: 'engineering', desc: 'Análisis técnico y soporte profesional.' },
    { title: 'Auditoría', icon: 'fact_check', desc: 'Revisión, validación y trazabilidad.' },
    { title: 'Gestión económica', icon: 'payments', desc: 'Presupuesto, seguimiento y lectura de resultados.' },
  ];

  if (isSection) {
    // ==========================
    // HOME SECTION VIEW (Summary)
    // ==========================
    return (
      <section id="nosotros" ref={sectionRef} className="relative z-30 py-32 bg-[#050e17] overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-accent/5 rounded-full blur-[120px]"></div>
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(rgba(197,179,88,0.15) 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className={`lg:col-span-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-[2px] w-8 bg-accent"></div>
                <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">Identidad Institucional</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-12 tracking-tight uppercase">
                Quiénes <span className="text-accent">Somos</span>
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                <div className="relative pl-8 border-l border-white/10 space-y-8">
                  <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
                    <strong>AG+</strong> acompaña obras y proyectos desde una lógica de gestión orientada al <strong>control, la trazabilidad y la toma de decisiones, asegurando cumplimiento de objetivos</strong>.
                  </p>
                  <p className="text-gray-400 font-light leading-relaxed">
                    "Integramos criterio técnico y análisis económico para intervenir con <strong>estructura, método y capacidad de control</strong> en cada etapa."
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {areas.map((area, idx) => (
                    <div key={idx} className="group p-4 rounded bg-white/[0.02] border border-white/5 hover:border-accent/30 transition-all">
                      <span className="material-symbols-outlined text-accent text-2xl mb-2">{area.icon}</span>
                      <h4 className="text-white font-bold text-[10px] uppercase tracking-widest leading-tight">{area.title}</h4>
                    </div>
                  ))}
                </div>

                {/* Call to Action for Full Page */}
                <div className="pt-8 flex flex-col sm:flex-row gap-6">
                  <button 
                    onClick={() => onNavigate?.('company')}
                    className="group flex items-center gap-3 text-accent text-sm font-bold uppercase tracking-widest hover:text-white transition-all active:scale-95 duration-300"
                  >
                    <span>Conocé nuestra propuesta</span>
                    <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                       <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ==========================
  // FULL PAGE VIEW (Internal)
  // ==========================
  return (
    <section id="nosotros-full" ref={sectionRef} className="relative z-30 pt-44 pb-32 bg-[#050e17] overflow-hidden">
      <SEO 
        title="Quiénes Somos" 
        description="Conoce la trayectoria de AG+ Ingenieros, nuestra filosofía de trabajo y nuestro enfoque en la excelencia técnica."
      />
      {/* Tech Background */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_20%,_rgba(197,179,88,0.1)_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', 
          backgroundSize: '60px 60px' 
        }}></div>
      </div>

      <div className={`max-w-7xl mx-auto px-6 relative z-10 text-center mb-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-[2px] w-8 bg-accent"></div>
            <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Ecosistema AG+ // Identidad</span>
          <div className="h-[2px] w-8 bg-accent"></div>
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-none">
          QUIÉNES <span className="text-accent">SOMOS</span>
        </h1>
        <p className="text-gray-400 text-xl font-light max-w-3xl leading-relaxed mx-auto">
          Un equipo de ingenieros enfocado en aportar estructura, método y capacidad de control técnico integral.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 space-y-32">
        
        {/* SECCIÓN: ENFOQUE */}
        <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-6 mb-12">
             <h2 className="text-accent font-mono text-sm tracking-widest uppercase flex-shrink-0">// 01 Enfoque</h2>
             <div className="flex-grow h-px bg-white/10"></div>
          </div>
          <p className="text-2xl md:text-3xl text-gray-200 font-light leading-relaxed">
            <strong>AG+ acompaña obras y proyectos</strong> desde una lógica de gestión profesional orientada al <strong>control, la trazabilidad y la toma de decisiones con respaldo técnico</strong>. Su intervención busca ordenar procesos, anticipar desvíos y mejorar la lectura integral de cada etapa del proyecto.
          </p>
        </div>

        {/* SECCIÓN: FORMA DE TRABAJO */}
        <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-6 mb-12">
             <h2 className="text-accent font-mono text-sm tracking-widest uppercase flex-shrink-0">// 02 Forma de trabajo</h2>
             <div className="flex-grow h-px bg-white/10"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
              La empresa integra <strong>criterio técnico, seguimiento operativo y análisis económico</strong> para intervenir con mayor claridad sobre obras, desarrollos y procesos vinculados a ejecución. No se trata solo de supervisar tareas, sino de <strong>aportar estructura, método y capacidad de control</strong>.
            </p>
            <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
              El abordaje combina <strong>diagnóstico inicial, planificación, seguimiento y cierre</strong> con información útil para decidir. Esto permite sostener una mirada más completa sobre <strong>alcance, avance, desvíos y resultado final</strong> del proyecto.
            </p>
          </div>
        </div>

        {/* SECCIÓN: AREAS DE INTERVENCION */}
        <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-6 mb-16">
             <h2 className="text-accent font-mono text-sm tracking-widest uppercase flex-shrink-0">// 03 Áreas de intervención</h2>
             <div className="flex-grow h-px bg-white/10"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {areas.map((area, idx) => (
              <div key={idx} className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-accent/40 transition-all duration-700 hover:-translate-y-2">
                <div className="w-14 h-14 bg-accent/5 border border-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                  <span className="material-symbols-outlined text-2xl group-hover:rotate-[360deg] transition-transform duration-1000" aria-label={area.title}>{area.icon}</span>
                </div>
                <h3 className="text-white font-bold text-xl mb-3 tracking-tight group-hover:text-accent transition-colors">{area.title}</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed group-hover:text-gray-200">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Company;