import { smoothScrollToId } from '../utils/scroll';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Method from '../components/Method';
import Contact from '../components/Contact';
import Projects, { Project } from '../components/Projects';
import PartnerCVBox from '../components/PartnerCVBox';
import LandingFAQ from '../components/LandingFAQ';

const GERENCIAMIENTO_FAQS = [
  {
    question: '¿Qué diferencia hay entre gerenciamiento de obra y dirección técnica tradicional?',
    answer:
      'La dirección técnica tradicional controla el cumplimiento de planos y especificaciones. El gerenciamiento integral suma planificación de hitos, coordinación entre contratistas, control económico-financiero, seguimiento de certificaciones y reportes ejecutivos de desvíos para decidir con información objetiva.',
  },
  {
    question: '¿Pueden intervenir para auditar una obra ya iniciada que presenta desvíos?',
    answer:
      'Sí. Realizamos auditorías técnicas y económicas sobre obras en curso para relevar avance físico real, validar certificaciones, detectar brechas de plazo o costo y definir un plan de encauzamiento.',
  },
  {
    question: '¿Qué incluye la primera instancia sin cargo?',
    answer:
      'Una revisión inicial del proyecto, documentación disponible o estado de obra junto a los socios fundadores para evaluar viabilidad, alcance de intervención necesario y modalidad de trabajo acorde al caso.',
  },
  {
    question: '¿En qué zonas de Argentina operan?',
    answer:
      'Nuestra sede central está en Ciudad Autónoma de Buenos Aires, pero gerenciamos y auditamos proyectos en todo el país, con experiencia activa en Buenos Aires, Córdoba, Santa Fe y Neuquén.',
  },
];

interface GerenciamientoProps {
  onNavigate: (view: string) => void;
  onProjectSelect: (project: Project) => void;
  onPartnerCVSelect?: (partnerId: string) => void;
}

const Gerenciamiento: React.FC<GerenciamientoProps> = ({ onNavigate, onProjectSelect, onPartnerCVSelect }) => {

  const partners = [
    {
      name: "Ing. Ariel Bevilacqua",
      title: "Ingeniero en Construcciones — UTN Córdoba",
      role: "Gerenciamiento · Dirección de Obra",
      contact: "+54 9 11 2286-6129",
      description: "Más de 30 años de trayectoria en obras de infraestructura y arquitectura de alto impacto. Gerente General, coordinador de proyectos y director de obra en empresas líderes del sector. Referente en el gerenciamiento de obras de envergadura institucional y pública en Argentina y el exterior.",
      education: [
        "Project Manager — UADE",
        "Logística y Gestión Empresaria — UTN / ASDEA",
        "Jefatura de Obra — Centro de Ingenieros Córdoba"
      ],
      authority: '"28 contratos activos simultáneos bajo su conducción como Gerente General" — NIRO CONSTRUYE S.A., 2022–2024',
      image: "/assets/images/ariel.webp",
      avatar: "/assets/images/c1.webp"
    },
    {
      name: "Ing. Gabriel Velásquez",
      title: "Ingeniero Civil — Universidad Nacional del Sur",
      role: "Consultoría · Gestión Económica · Licitaciones",
      contact: "+54 9 11 3235-3357",
      description: "Ingeniero Civil con más de 30 años de experiencia en obras de infraestructura, arquitectura y desarrollo urbano. Especialista en gestión económica de proyectos, estudio de licitaciones de alta complejidad y dirección de equipos interdisciplinarios.",
      education: [
        "PDEC — Programa Dirección de Empresas de Construcción, IAE",
        "Postgrado en Project Management — PMI / IAC",
        "Postgrado en Dirección de Estructuras de HºAº — FIUBA"
      ],
      authority: '"Gerente de Proyecto UTE ESUCO-RIVA en el Centro Cultural Kirchner — 110.000 m² · Obra más importante de la Argentina"',
      image: "/assets/images/gabriel.webp",
      avatar: "/assets/images/c2.webp"
    }
  ];

  return (
    <div className="bg-[#071828] text-white overflow-hidden">

      {/* HERO SECTION - ESTILO COMPANY */}
      <section className="relative z-30 pt-44 pb-32 bg-[#071828] overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_20%,_rgba(197,179,88,0.1)_0%,_transparent_50%)]"></div>
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', 
            backgroundSize: '60px 60px' 
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-[2px] w-8 bg-accent"></div>
            <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Ecosistema AG+ // Unidad Técnica</span>
            <div className="h-[2px] w-8 bg-accent"></div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tighter leading-none uppercase">
            Gerenciamiento y <span className="text-accent">consultoría</span>
          </h1>
          <p className="text-gray-400 text-xl md:text-2xl font-light max-w-4xl leading-relaxed mx-auto mb-10">
            Asumimos la responsabilidad de conducir integralmente, o simplemente auditar o asesorar para llevar adelante tu proyecto de construcción. Planificamos, gestionamos y conducimos el mismo para cumplir los objetivos propuestos, técnicos, económicos y de plazo. Para ello contamos con las herramientas necesarias para visualizar la trazabilidad en cada etapa de obra y tomar decisiones a partir de información objetiva como respaldo.
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="#contacto"
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  smoothScrollToId('contacto');
                }
              }}
              className="btn btn-primary group"
            >
              <span className="relative z-10 flex items-center gap-3">
                Consultar con el equipo <span aria-hidden="true" className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* MÉTODO SECTION (PRIMERO) */}
      <section className="bg-[#071828]">
        <Method isSection={true} onNavigate={onNavigate} />
      </section>

      {/* PARTNERS SECTION (SOCIOS CON CVS Y FOTOS REALES) */}
      <section className="py-32 bg-[#081e30] border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <div className="flex items-center justify-center gap-6 mb-8">
               <div className="h-px w-12 bg-white/10"></div>
               <p className="text-accent font-mono text-sm tracking-widest uppercase">// Liderazgo Técnico</p>
               <div className="h-px w-12 bg-white/10"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">Estructura <span className="text-accent">directiva</span></h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">Quiénes dirigen la estrategia de cada proyecto asegurando la lectura integral del mismo.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {partners.map((partner, i) => (
              <PartnerCVBox key={i} partner={partner} index={i} onNavigate={onNavigate} onPartnerCVSelect={onPartnerCVSelect} />
            ))}
          </div>
        </div>
      </section>

      {/* PROYECTOS DESTACADOS (DINÁMICO) */}
      <section className="bg-[#071828]">
         <Projects onProjectSelect={onProjectSelect} onViewAll={() => onNavigate('projects-list')} filterCategory="gerenciamiento" />
      </section>

      <LandingFAQ items={GERENCIAMIENTO_FAQS} bgClass="bg-[#071828]" />

      {/* FINAL CTA SECTION */}
      <section id="contacto" className="py-32 bg-[#081e30] relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 opacity-10">
           <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8 uppercase">
            ¿Tenés una obra o proyecto para evaluar?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-12">
            Si necesitás gerenciar, auditar o dirigir una obra, AG+ puede revisar el caso y proponer una forma de intervención técnicamente respaldada. La primera instancia es sin cargo.
          </p>
          
          <div className="flex flex-col items-center">
            <a
                href={getHrefForView('contact')}
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    onNavigate('contact');
                  }
                }}
                className="btn btn-primary group"
            >
                <span className="relative z-10 flex items-center gap-3">
                  Ir al formulario de contacto <span aria-hidden="true" className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Gerenciamiento;
