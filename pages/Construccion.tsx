import { smoothScrollToId } from '../utils/scroll';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Projects, { Project } from '../components/Projects';
import PartnerCVBox from '../components/PartnerCVBox';
import Method from '../components/Method';
import LandingFAQ from '../components/LandingFAQ';

const CONSTRUCCION_FAQS = [
  {
    question: '¿Qué incluye la ejecución de obra bajo modelo EPC?',
    answer:
      'Abarca ingeniería ejecutiva, gestión de compras y suministros, logística de obrador y ejecución integral en campo con un único interlocutor técnico-económico responsable del plazo, la calidad y el presupuesto acordado.',
  },
  {
    question: '¿Qué tipologías de obras construyen y administran?',
    answer:
      'Obras civiles, arquitectura corporativa, complejos hoteleros y comerciales, naves y plantas industriales, infraestructura educativa, hospitalaria y desarrollos residenciales de mediana y gran escala.',
  },
  {
    question: '¿Cómo controlan el avance físico y financiero durante la obra?',
    answer:
      'Aplicamos seguimiento por hitos operativos, certificaciones auditadas, control de compras críticas y lectura semanal de desvíos para anticipar interferencias de cronograma antes de que impacten en el costo final.',
  },
  {
    question: '¿Pueden cotizar y ejecutar sobre un proyecto ejecutivo ya desarrollado?',
    answer:
      'Sí. Revisamos la documentación ejecutiva existente, verificamos interferencias constructivas y cómputos, y presentamos una propuesta técnica de ejecución con cronograma e hitos verificables.',
  },
];

interface ConstruccionProps {
  onNavigate: (view: string) => void;
  onProjectSelect: (project: Project) => void;
  onPartnerCVSelect?: (partnerId: string) => void;
}

const Construccion: React.FC<ConstruccionProps> = ({ onNavigate, onProjectSelect, onPartnerCVSelect }) => {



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

      {/* HERO SECTION - ESTILO COMPANY */}
      <section className="relative z-30 pt-44 pb-32 bg-[#071828] overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,_rgba(197,179,88,0.1)_0%,_transparent_50%)]"></div>
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', 
            backgroundSize: '60px 60px' 
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-10">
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
              Consultar con el equipo
            </a>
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
               <p className="text-accent font-mono text-sm tracking-widest uppercase">// Liderazgo Ejecutivo</p>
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

      <LandingFAQ items={CONSTRUCCION_FAQS} bgClass="bg-[#081e30]" />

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
                Ir al formulario de contacto
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Construccion;
