import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Projects, { Project } from '../components/Projects';
import PartnerCVBox from '../components/PartnerCVBox';

interface ConstruccionProps {
  onNavigate: (view: string) => void;
  onProjectSelect: (project: Project) => void;
}

const Construccion: React.FC<ConstruccionProps> = ({ onNavigate, onProjectSelect }) => {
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

  const quadrants = [
    { 
        id: "01",
        title: "Logística", 
        icon: "local_shipping", 
        desc: "Planificación estratégica de recursos técnicos y humanos para asegurar el correcto flujo de obra." 
    },
    { 
        id: "02",
        title: "Ingeniería", 
        icon: "engineering", 
        desc: "Gestión rigurosa de compras y contrataciones bajo criterios técnicos y de eficiencia económica." 
    },
    { 
        id: "03",
        title: "Ejecución", 
        icon: "construction", 
        desc: "Administración directa de la obra y coordinación especializada de todos los gremios intervinientes." 
    },
    { 
        id: "04",
        title: "Entrega", 
        icon: "verified", 
        desc: "Cumplimiento estricto de los plazos comprometidos y controles exhaustivos de calidad." 
    }
  ];

  const partners = [
    {
      name: "Ing. Ariel Bevilacqua",
      title: "Ingeniero en Construcciones — UTN Córdoba",
      role: "Dirección General de Obra · Logística",
      contact: "+54 9 11 2286-6129",
      description: "Coordinación operativa en terreno. Establece el ritmo de avance, define la logística general del obrador y toma las decisiones técnicas en el campo para destrabar conflictos de cronograma.",
      education: [
        "Project Manager — UADE",
        "Logística y Gestión Empresaria — UTN / ASDEA",
        "Jefatura de Obra — Centro de Ingenieros Córdoba"
      ],
      authority: '"Especialista en la conducción simultánea de obras bajo modelos de ritmo acelerado y logística compleja."',
      image: "/assets/images/ariel_bevilacqua.jpg"
    },
    {
      name: "Ing. Gabriel Velásquez",
      title: "Ingeniero Civil — Universidad Nacional del Sur",
      role: "Gestión de Contratos · Auditoría",
      contact: "+54 9 11 3235-3357",
      description: "Gestión administrativa y económica de la construcción. Realiza el seguimiento financiero de la obra, la auditoría sobre las compras, contratos con proveedores y certificación de avance.",
      education: [
        "PDEC — Programa Dirección de Empresas de Construcción, IAE",
        "Postgrado en Project Management — PMI / IAC",
        "Postgrado en Dirección de Estructuras de HºAº — FIUBA"
      ],
      authority: '"Auditoría constante sobre el flujo financiero operativo de la obra, minimizando contingencias."',
      image: "/assets/images/gabriel_velasquez.jpg"
    }
  ];

  return (
    <div className="bg-[#071828] text-white overflow-hidden">
      <SEO 
        title="Obras y Construcción | AGMAS" 
        description="Ejecución integral, logística y capacidad operativa aplicada a obras de magnitud."
      />

      {/* HERO SECTION - ESTILO COMPANY */}
      <section className="relative z-30 pt-44 pb-32 bg-[#071828] overflow-hidden" ref={sectionRef}>
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,_rgba(197,179,88,0.1)_0%,_transparent_50%)]"></div>
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', 
            backgroundSize: '60px 60px' 
          }}></div>
        </div>

        <div className={`max-w-7xl mx-auto px-6 relative z-10 text-center mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-[2px] w-8 bg-accent"></div>
            <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Ecosistema AGMAS // Unidad Operativa</span>
            <div className="h-[2px] w-8 bg-accent"></div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tighter leading-none uppercase">
            OBRAS Y <br className="hidden md:block"/><span className="text-accent">CONSTRUCCIÓN</span>
          </h1>
          <p className="text-gray-400 text-xl md:text-2xl font-light max-w-4xl leading-relaxed mx-auto mb-10">
            Ejecución integral, logística y capacidad operativa. Transformamos proyectos ejecutivos en obras construidas bajo estándares estrictos de tiempo y control.
          </p>
          <div className="flex justify-center gap-6">
            <button 
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-accent text-[#071828] font-bold text-[10px] uppercase tracking-[0.2em] rounded hover:bg-white transition-all transform active:scale-95 shadow-[0_10px_30px_rgba(197,179,88,0.2)]"
            >
              Consultar con el equipo
            </button>
          </div>
        </div>
      </section>

      {/* MÉTODO SECTION (CUADRANTES) */}
      <section className="py-32 bg-[#081e30] border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
             <div className="flex items-center justify-center gap-6 mb-8">
               <div className="h-px w-12 bg-white/10"></div>
               <h2 className="text-accent font-mono text-sm tracking-widest uppercase">// El Método Constructivo</h2>
               <div className="h-px w-12 bg-white/10"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">Proceso de <span className="text-accent italic">Ejecución</span></h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">
              Abordamos cada obra a través de 4 cuadrantes operativos que aseguran el control total desde el inicio del movimiento de suelos hasta la certificación final.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {quadrants.map((q, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-[#071828] border border-white/5 rounded-3xl transition-all duration-500 hover:border-accent/40 shadow-xl relative overflow-hidden flex flex-col items-center text-center"
              >
                  <span className="absolute top-4 left-6 text-6xl font-bold text-white/[0.02] select-none pointer-events-none group-hover:text-accent/5 transition-colors duration-500">
                      {q.id}
                  </span>
                  
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-colors duration-500 mb-8 relative z-10">
                      <span className="material-symbols-outlined text-4xl">{q.icon}</span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 uppercase tracking-tighter group-hover:text-accent transition-colors duration-500 relative z-10">
                    {q.title}
                  </h3>
                  
                  <p className="text-gray-400 font-light leading-relaxed group-hover:text-gray-300 transition-colors duration-500 relative z-10 max-w-sm">
                    {q.desc}
                  </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section className="py-32 bg-[#071828] border-b border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <div className="flex items-center justify-center gap-6 mb-8">
               <div className="h-px w-12 bg-white/10"></div>
               <h2 className="text-accent font-mono text-sm tracking-widest uppercase">// Liderazgo Ejecutivo</h2>
               <div className="h-px w-12 bg-white/10"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-6">ESTRUCTURA <span className="text-accent italic">OPERATIVA</span></h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">La obra no se gestiona desde el escritorio. Nuestro liderazgo actúa de manera directa en las decisiones de campo.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {partners.map((partner, i) => (
              <PartnerCVBox key={i} partner={partner} index={i} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* PROYECTOS DESTACADOS (DINÁMICO) */}
      <section className="bg-[#081e30]">
         <Projects onProjectSelect={onProjectSelect} onViewAll={() => onNavigate('projects-list')} filterCategory="construccion" />
      </section>

      {/* FINAL CTA SECTION */}
      <section id="contacto" className="py-32 bg-[#071828] relative overflow-hidden border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-8">
            ¿Tenés una obra y necesitás una constructora sólida?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-12">
            La primera conversación es sin cargo. Acercanos tu proyecto ejecutivo o inquietud y evaluaremos juntos cómo podemos llevar la obra a la realidad sin desvíos.
          </p>
          
          <div className="flex flex-col items-center">
            <button 
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-accent text-[#071828] font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] rounded hover:bg-white transition-all transform active:scale-95 shadow-[0_10px_30px_rgba(197,179,88,0.2)]"
            >
                Ir al formulario de contacto
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Construccion;
