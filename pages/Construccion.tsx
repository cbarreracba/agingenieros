import { smoothScrollToId } from '../utils/scroll';
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Projects, { Project } from '../components/Projects';
import PartnerCVBox from '../components/PartnerCVBox';
import Method from '../components/Method';

interface ConstruccionProps {
  onNavigate: (view: string) => void;
  onProjectSelect: (project: Project) => void;
  onPartnerCVSelect?: (partnerId: string) => void;
}

const Construccion: React.FC<ConstruccionProps> = ({ onNavigate, onProjectSelect, onPartnerCVSelect }) => {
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
      image: "/assets/images/ariel.webp",
      avatar: "/assets/images/c1.webp"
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
      image: "/assets/images/gabriel.webp",
      avatar: "/assets/images/c2.webp"
    }
  ];

  return (
    <div className="bg-[#071828] text-white overflow-hidden">
      <SEO 
        title="Obras y Construcción | AG+" 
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
            <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Ecosistema AG+ // Unidad Operativa</span>
            <div className="h-[2px] w-8 bg-accent"></div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tighter leading-none uppercase">
            OBRAS Y <br className="hidden md:block"/><span className="text-accent">CONSTRUCCIÓN</span>
          </h1>
          <p className="text-gray-400 text-xl md:text-2xl font-light max-w-4xl leading-relaxed mx-auto mb-10">
            Transformamos proyectos en edificios bajo estándares estrictos, aplicando nuestra metodología para el gerenciamiento de proyectos, asegurando calidad, plazos y resultado económico.
          </p>
          <div className="flex justify-center gap-6">
            <button 
              onClick={() => smoothScrollToId('contacto')}
              className="px-8 py-4 bg-accent text-[#071828] font-bold text-[10px] uppercase tracking-[0.2em] rounded hover:bg-white transition-all transform active:scale-95 shadow-[0_10px_30px_rgba(197,179,88,0.2)]"
            >
              Consultar con el equipo
            </button>
          </div>
        </div>
      </section>

      {/* MÉTODO SECTION */}
      <Method isSection={true} onNavigate={onNavigate} />

      {/* PARTNERS SECTION */}
      <section className="py-32 bg-[#071828] border-b border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <div className="flex items-center justify-center gap-6 mb-8">
               <div className="h-px w-12 bg-white/10"></div>
               <h2 className="text-accent font-mono text-sm tracking-widest uppercase">// Liderazgo Ejecutivo</h2>
               <div className="h-px w-12 bg-white/10"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">Estructura <span className="text-accent">directiva</span></h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">La obra no se gestiona desde el escritorio. Nuestro liderazgo actúa de manera directa en las decisiones de campo.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {partners.map((partner, i) => (
              <PartnerCVBox key={i} partner={partner} index={i} onNavigate={onNavigate} onPartnerCVSelect={onPartnerCVSelect} />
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
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8 uppercase">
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
