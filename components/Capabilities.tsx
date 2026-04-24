import React, { useState, useEffect, useRef } from 'react';
import SEO from './SEO';

interface CapabilitiesProps {
  isSection?: boolean;
  onNavigate?: (view: string) => void;
}

const Capabilities: React.FC<CapabilitiesProps> = ({ isSection = false, onNavigate }) => {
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

  const allServices = [
    {
      id: '01',
      title: 'Gerenciamiento de obras',
      icon: 'engineering',
      desc: 'Coordinación general del proyecto, seguimiento de ejecución, control de avance y organización de actores involucrados para sostener orden, previsibilidad y mejor control del trabajo.'
    },
    {
      id: '02',
      title: 'Consultoría de ingeniería',
      icon: 'biotech',
      desc: 'Análisis técnico, evaluación de alternativas y acompañamiento profesional para respaldar decisiones vinculadas a factibilidad, alcance y criterios de ejecución.'
    },
    {
      id: '03',
      title: 'Dirección técnica',
      icon: 'construction',
      desc: 'Supervisión de obra, control de cumplimiento técnico y seguimiento de prioridades operativas con una mirada enfocada en calidad y coordinación.'
    },
    {
      id: '04',
      title: 'Auditoría técnica',
      icon: 'fact_check',
      desc: 'Revisión documental, validación de procesos, análisis del estado del proyecto y trazabilidad de decisiones para obtener una lectura más clara del trabajo y sus riesgos.'
    },
    {
      id: '05',
      title: 'Desarrollo y ordenamiento de proyectos',
      icon: 'architecture',
      desc: 'Estructuración inicial del trabajo, definición de criterios, organización de etapas y acompañamiento para dar marco técnico y operativo a proyectos que requieren mayor claridad de gestión.'
    },
    {
      id: '06',
      title: 'Gestión económica',
      icon: 'payments',
      desc: 'Desarrollo de presupuesto base cero, seguimiento económico, lectura de desvíos, generación de informes y análisis del resultado final para integrar la dimensión financiera al control del proyecto.'
    },
    {
      id: '07',
      title: 'Construcción eficiente',
      icon: 'precision_manufacturing',
      desc: 'calidad: cumplimiento de plazos y resultados económicos.'
    },
    {
      id: '08',
      title: 'Proyecto, Diseño e Ingeniería.',
      icon: 'architecture',
      desc: 'Solución eficiente de necesidades.'
    },
    {
      id: '09',
      title: 'Trayectoria en proyectos de gran escala',
      icon: 'domain',
      desc: 'Expertice consolidado en grandes obras de Ingeniería y Arquitectura'
    }
  ];

  const sectionServices = [
    {
      id: '01',
      title: 'Gerenciamiento de obras',
      icon: 'engineering',
      desc: 'Coordinación, seguimiento y control de ejecución.'
    },
    {
      id: '02',
      title: 'Consultoría técnica',
      icon: 'biotech',
      desc: 'Evaluación y soporte profesional para decisiones complejas.'
    },
    {
      id: '03',
      title: 'Dirección técnica',
      icon: 'construction',
      desc: 'Supervisión de obra y control de cumplimiento técnico.'
    },
    {
      id: '04',
      title: 'Auditoría técnica',
      icon: 'fact_check',
      desc: 'Revisión documental y trazabilidad de decisiones.'
    },
    {
      id: '05',
      title: 'Desarrollo de proyectos',
      icon: 'architecture',
      desc: 'Estructuración y organización técnica inicial.'
    },
    {
      id: '06',
      title: 'Gestión económica',
      icon: 'payments',
      desc: 'Presupuesto, seguimiento y lectura de desvíos.'
    },
    {
      id: '07',
      title: 'Construcción eficiente',
      icon: 'precision_manufacturing',
      desc: 'calidad: cumplimiento de plazos y resultados económicos.'
    },
    {
      id: '08',
      title: 'Proyecto, Diseño e Ingeniería.',
      icon: 'architecture',
      desc: 'Solución eficiente de necesidades.'
    },
    {
      id: '09',
      title: 'Trayectoria en proyectos de gran escala',
      icon: 'domain',
      desc: 'Expertice consolidado en grandes obras de Ingeniería y Arquitectura'
    }
  ];

  const services = isSection ? sectionServices : allServices;

  return (
    <section 
      id="capacidades" 
      ref={sectionRef} 
      className={`relative z-30 transition-colors duration-1000 ${isSection ? 'py-24' : 'pt-44 pb-32 min-h-screen'} bg-[#050e17] overflow-hidden`}
    >
      {!isSection && (
        <SEO 
          title="Nuestras Capacidades" 
          description="Gerenciamiento de obra, Consultoría técnica y Gestión económica financiera de proyectos de arquitectura e ingeniería."
        />
      )}
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(197,179,88,0.08)_0%,_transparent_50%)]"></div>
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION - CENTERED */}
        <div className={`mb-24 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-[2px] w-8 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
            <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Especialización AG+</span>
            <div className="h-[2px] w-8 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
          </div>
          
          <div className="relative">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-none relative z-10">
              {isSection ? (
                <>Capacidades <span className="text-accent">y servicios</span></>
              ) : (
                <>CAPACIDADES <span className="text-accent">Y SERVICIOS</span></>
              )}
            </h1>
            
          </div>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <div 
              key={service.id}
              className={`group relative ${isSection ? 'p-6' : 'p-8'} bg-white/[0.03] border border-white/10 rounded-2xl transition-all duration-1000 ease-luxury transform hover:bg-white/[0.05] hover:border-accent/40 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Giant Background Number - Only for Internal */}
              {!isSection && (
                <div className="absolute -bottom-2 -right-2 text-8xl font-bold text-white/[0.01] pointer-events-none select-none leading-none">
                  {service.id}
                </div>
              )}

              <div className={`relative z-10 ${isSection ? 'space-y-4' : 'space-y-6'}`}>
                <div className={`${isSection ? 'w-12 h-12' : 'w-14 h-14'} flex items-center justify-center rounded-xl bg-accent/5 border border-accent/20 group-hover:bg-accent group-hover:text-primary transition-all duration-500`}>
                  <span className={`${isSection ? 'text-xl' : 'text-2xl'} material-symbols-outlined group-hover:rotate-[360deg] transition-transform duration-1000`} aria-label={service.title}>
                    {service.icon}
                  </span>
                </div>
                
                <div>
                  <h3 className={`${isSection ? 'text-lg' : 'text-xl'} font-bold text-white mb-3 tracking-tight group-hover:text-accent transition-colors duration-500`}>
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-light leading-relaxed group-hover:text-gray-200 transition-colors">
                    {service.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM CALLOUT / NAVIGATION */}
        <div className={`mt-24 text-center transition-all duration-1000 delay-[800ms] ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {isSection && (
            <div className="mb-16">
              <button 
                onClick={() => onNavigate?.('capabilities')}
                className="group flex flex-col items-center gap-4 mx-auto active:scale-95 transition-transform"
              >
                <span className="text-accent text-[10px] uppercase tracking-[0.5em] group-hover:text-white transition-colors">Explorar propuesta profesional completa</span>
                <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-700">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </button>
            </div>
          )}
          <div className="inline-block p-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent w-full max-w-lg mb-12"></div>
          <p className="text-gray-500 font-light italic text-xl max-w-2xl mx-auto uppercase tracking-tighter">
            AG+ // Estructura, método y capacidad de control técnico integral.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Capabilities;