import { smoothScrollToId } from '../utils/scroll';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Projects, { Project } from '../components/Projects';
import PartnerCVBox from '../components/PartnerCVBox';
import LandingFAQ from '../components/LandingFAQ';

const DESARROLLOS_FAQS = [
  {
    question: '¿Trabajan solo desarrollos propios o también para terceros y en sociedad?',
    answer:
      'Intervenimos bajo las tres modalidades: desarrollos integrales para comitentes privados, estructuración conjunta con propietarios de terrenos o inversores, y proyectos propios evaluados bajo la misma ecuación técnica y económica.',
  },
  {
    question: '¿Qué define si un desarrollo inmobiliario es viable según la ecuación económica?',
    answer:
      'Cruzamos capacidad constructiva normativa, precio de venta real de la zona, costo base cero (CBC), cronograma de desembolsos y flujo de ingresos. Si la ecuación no alcanza el margen objetivo dentro del horizonte de riesgo, el proyecto se recalibra antes de ejecutar.',
  },
  {
    question: '¿Por qué ejecutan bajo modelo EPC dentro del desarrollo?',
    answer:
      'Unificar ingeniería, compras y construcción (EPC) evita vacíos de responsabilidad entre estudio de arquitectura, contratistas y gerencia, permitiendo controlar presupuesto, plazos y calidad constructiva hasta la posventa.',
  },
  {
    question: '¿Pueden evaluar un terreno antes de concretar la compra?',
    answer:
      'Sí. La primera etapa del método consiste justamente en relevar la locación, su potencial máximo vendible y las restricciones técnicas y normativas antes de comprometer capital.',
  },
];

interface DesarrollosProps {
  onNavigate: (view: string) => void;
  onProjectSelect: (project: Project) => void;
  onPartnerCVSelect?: (partnerId: string) => void;
}

const Desarrollos: React.FC<DesarrollosProps> = ({ onNavigate, onProjectSelect, onPartnerCVSelect }) => {

  const steps = [
    { 
      id: "01", 
      title: "Locación", 
      subtitle: "Búsqueda y análisis de la locación",
      short: "Identificación y evaluación estratégica de la locación para desarrollar el proyecto inmobiliario.",
      expanded: "No cualquier terreno es viable. Antes de comprometer capital, analizamos la locación con criterio técnico y comercial: acceso a servicios, normativa vigente, entorno competitivo y perspectivas de valorización.",
      icon: "location_on"
    },
    { 
      id: "02", 
      title: "Estudio de Mercado", 
      subtitle: "Potencial máximo de venta",
      short: "Análisis del potencial máximo de venta inmobiliario en la localía.",
      expanded: "Determinamos cuánto puede valer el proyecto antes de diseñarlo. Cruzamos datos de mercado, capacidad edilicia permitida y categorización tipológica para establecer el techo de precio de venta y el volumen posible de unidades.",
      icon: "analytics"
    },
    { 
      id: "03", 
      title: "Anteproyecto e Informe", 
      subtitle: "Proyecto arquitectónico y resultados",
      short: "Confección del anteproyecto arquitectónico e informe final con proyecciones.",
      expanded: "Damos forma al proyecto antes de invertir en ingeniería definitiva. Renders, animaciones y un informe económico concreto: superficie vendible, precio por unidad, margen estimado y plazo de recupero.",
      icon: "architecture"
    },
    { 
      id: "04", 
      title: "Ecuación Económica", 
      subtitle: "Ecuación técnica con límite en el resultado",
      short: "Plan de inversión, cash flow y flujo de ventas atados al objetivo.",
      expanded: "El proyecto no avanza si los números no cierran. Confeccionamos la ecuación económica completa: inversión total, cronograma de desembolsos y cash flow. El resultado económico objetivo define el límite.",
      icon: "calculate",
      isKey: true
    },
    { 
      id: "05", 
      title: "Estructura Societaria", 
      subtitle: "Armado del paquete accionario",
      short: "Confección del fideicomiso o sociedad de trabajo.",
      expanded: "Estructuramos la forma jurídica más conveniente para el desarrollo. Cada estructura protege al inversor, ordena los aportes y define con claridad la distribución del resultado.",
      icon: "gavel"
    },
    { 
      id: "06", 
      title: "Ejecución (EPC)", 
      subtitle: "Ejecución integral bajo modelo EPC",
      short: "Gestión unificada: Ingenierías, Compras y Construcción.",
      expanded: "Un solo responsable técnico desde el proyecto ejecutivo hasta la entrega. El modelo EPC elimina los vacíos de responsabilidad entre contratistas. Coordinamos ingeniería, compras y obra.",
      icon: "construction"
    },
    { 
      id: "07", 
      title: "Posventa y Garantía", 
      subtitle: "Equipo disponible",
      short: "Soporte al comitente durante todo el período de garantía.",
      expanded: "La obra no termina en la entrega. Mantenemos un equipo disponible para resolver observaciones, gestionar garantías de materiales y asegurar la satisfacción durante el período de garantía.",
      icon: "verified_user"
    }
  ];

  const partners = [
    {
      name: "Ing. Ariel Bevilacqua",
      title: "Ingeniero en Construcciones — UTN Córdoba",
      role: "Gerenciamiento · Viabilidad Técnica",
      contact: "+54 9 11 2286-6129",
      description: "Especialista en estructuración técnica de proyectos de magnitud. Define la viabilidad constructiva, establece los parámetros de ejecución y garantiza el control sobre el proceso constructivo del desarrollo inmobiliario.",
      education: [
        "Project Manager — UADE",
        "Logística y Gestión Empresaria — UTN / ASDEA",
        "Jefatura de Obra — Centro de Ingenieros Córdoba"
      ],
      authority: '"Gestión integral de obras de alta complejidad, garantizando el cumplimiento de plazos técnicos e hitos operativos."',
      image: "/assets/images/ariel.webp",
      avatar: "/assets/images/c1.webp"
    },
    {
      name: "Ing. Gabriel Velásquez",
      title: "Ingeniero Civil — Universidad Nacional del Sur",
      role: "Estructuración Comercial · Ecuación Económica",
      contact: "+54 9 11 3235-3357",
      description: "Responsable de la ecuación económica del desarrollo. Analiza el techo de mercado, estructura los costos base cero (CBC) y define el vehículo jurídico y societario más eficiente para blindar la rentabilidad del inversor.",
      education: [
        "PDEC — Programa Dirección de Empresas de Construcción, IAE",
        "Postgrado en Project Management — PMI / IAC",
        "Postgrado en Dirección de Estructuras de HºAº — FIUBA"
      ],
      authority: '"Establece el límite de inversión basado en el análisis de recupero y el margen de seguridad del proyecto."',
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
            <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Ecosistema AG+ // Unidad de Negocio</span>
            <div className="h-[2px] w-8 bg-accent"></div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tighter leading-none uppercase">
            Desarrollos <span className="text-accent">Inmobiliarios</span>
          </h1>
          <p className="text-gray-400 text-xl md:text-2xl font-light max-w-4xl leading-relaxed mx-auto mb-10">
            Estudiamos, evaluamos, planteamos y ejecutamos desarrollos inmobiliarios con criterio técnico y ecuación económica comprobable. Proyectos para terceros o en sociedad.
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
              Evaluar un desarrollo
            </a>
          </div>
        </div>
      </section>

      {/* MÉTODO SECTION */}
      <section className="py-32 bg-[#081e30] border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-24 text-center">
             <div className="flex items-center justify-center gap-6 mb-8">
               <div className="h-px w-12 bg-white/10"></div>
               <p className="text-accent font-mono text-sm tracking-widest uppercase">// El Método</p>
               <div className="h-px w-12 bg-white/10"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">Proceso de <span className="text-accent">desarrollo</span></h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">
              Un proceso estructurado en 7 etapas que cubre desde la búsqueda del terreno hasta la posventa. Sin vacíos, sin improvisación.
            </p>
          </div>

          <div className="grid gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group grid md:grid-cols-[auto_1fr_1fr] gap-8 md:gap-12 p-8 md:p-10 bg-[#071828] border border-white/5 rounded-3xl transition-all duration-500 hover:border-accent/40 relative overflow-hidden ${step.isKey ? 'shadow-[0_0_30px_rgba(197,179,88,0.1)]' : ''}`}
              >
                {step.isKey && (
                  <div className="absolute top-0 right-0 px-4 py-1 bg-accent text-[#071828] rounded-bl-xl text-[12px] font-bold uppercase tracking-widest z-10">
                    Fase Crítica
                  </div>
                )}
                
                <span aria-hidden="true" className="absolute -bottom-4 right-6 text-8xl font-bold font-mono text-white/[0.07] group-hover:text-accent/[0.12] select-none pointer-events-none leading-none transition-colors duration-500">
                  {step.id}
                </span>

                {/* Icon */}
                <div className="flex flex-col items-center justify-center relative z-10">
                   <div className="w-20 h-20 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent/10 transition-colors duration-500">
                      <span aria-hidden="true" className="material-symbols-outlined text-3xl">{step.icon}</span>
                   </div>
                </div>

                {/* Title & Short */}
                <div className="flex flex-col justify-center relative z-10">
                    <p className="text-[12px] font-bold text-accent uppercase tracking-[0.3em] mb-2">{step.subtitle}</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter mb-4 group-hover:text-accent transition-colors duration-500">
                      {step.title}
                    </h3>
                    <p className="text-white font-light leading-relaxed">
                      {step.short}
                    </p>
                </div>

                {/* Expanded Text */}
                <div className="flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-12 relative z-10">
                   <p className="text-sm text-gray-400 font-light leading-relaxed group-hover:text-gray-300 transition-colors duration-500">
                      {step.expanded}
                   </p>
                </div>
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
               <p className="text-accent font-mono text-sm tracking-widest uppercase">// Dirección Ejecutiva</p>
               <div className="h-px w-12 bg-white/10"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 uppercase">Estructura <span className="text-accent">directiva</span></h2>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto">No somos intermediarios. Somos el equipo técnico que evalúa viabilidad, arma la ecuación y ejecuta la obra.</p>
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
         <Projects onProjectSelect={onProjectSelect} onViewAll={() => onNavigate('projects-list')} filterCategory="desarrollos" />
      </section>

      <LandingFAQ items={DESARROLLOS_FAQS} bgClass="bg-[#081e30]" />

      {/* FINAL CTA SECTION */}
      <section id="contacto" className="py-32 bg-[#071828] relative overflow-hidden border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8 uppercase">
            ¿Tenés un terreno o idea para evaluar?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-12">
            La primera conversación es sin cargo. Traenos el terreno, la idea o la duda, y evaluamos juntos si tiene sentido técnico y económico avanzar.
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

export default Desarrollos;
