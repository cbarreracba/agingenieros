import React from 'react';

interface CVData {
  name: string;
  role: string;
  image: string;
  profile: string;
  experience: {
    period: string;
    company: string;
    position: string;
    description: string;
    projects?: string[];
  }[];
  notableProjects: {
    name: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
  }[];
  specialStudies: string[];
}

const cvs: Record<string, CVData> = {
  "ariel": {
    name: "Oscar Ariel Bevilacqua",
    role: "Ingeniero en Construcciones",
    image: "/assets/images/ariel.webp",
    profile: "Ingeniero con más de 30 años de experiencia técnica y ejecutiva en la industria de la construcción. Especialista en el gerenciamiento de unidades de negocios de alta complejidad, habiendo liderado la expansión operativa de empresas líderes hasta alcanzar más de 28 contratos simultáneos. Su trayectoria abarca desde obras icónicas de restauración patrimonial (CCK, Teatro Colón) hasta infraestructura aeroportuaria, hospitalaria y de gran escala en Argentina y Panamá.",
    experience: [
      {
        period: "Febrero 2022 - Noviembre 2024",
        company: "NIRO CONSTRUYE S.A.",
        position: "Gerente General · Miembro del Directorio",
        description: "Liderazgo integral de la operación de las unidades de negocios de la empresa. Implementación de procedimientos de gestión, mecanismos de auditoría y estrategias de expansión que permitieron pasar de 6 a 28 contratos activos. Supervisión directa de las gerencias de Producción, Licitaciones, RRHH, Administración/Finanzas, Comercial y Control de Gestión."
      },
      {
        period: "Años 2020 - 2021",
        company: "ECCOTEC S.R.L.",
        position: "Gerente de Producción",
        description: "Responsabilidad integral técnica, económica y financiera sobre proyectos industriales críticos. Gestión de compras y ejecución de obras de alta precisión técnica.",
        projects: [
          "Ampliación Planta Aguas s.r.l.: Galpones industriales, oficinas y logística.",
          "Edificio Alpha II - INVAP: Obra civil arquitectura y estructura en el Centro Atómico Ezeiza (CAE).",
          "Massalin Particulares: Proyectos Open+ phases B y C, oficinas y módulos sanitarios industriales.",
          "Rotoplas Argentina: Edificios complementarios, cisternas y sala de máquinas.",
          "Mercedes Benz Argentina: Proyecto Motor, demolición técnica y pisos industriales de alta resistencia.",
          "Glaxo Smith Kline: Nuevo Laboratorio de Control de Calidad (3000 m2) con reparaciones estructurales.",
          "Planta de Ades: Nuevo edificio de oficinas (1000 m2) en Parque Industrial Pilar.",
          "Smart Fit: Nueva sede microcentro (2000 m2) con tecnología de última generación."
        ]
      },
      {
        period: "Años 2019 - 2020",
        company: "CUNUMI S.A.",
        position: "Gerente de Producción",
        description: "Dirección de obras de infraestructura urbana y educación de gran escala en el ámbito de CABA.",
        projects: [
          "Polo Educativo Mujica: Escuela Primaria N°25 (13.747 m2) y Secundaria N°6 (5.054 m2) en Retiro.",
          "Soterramiento Veredas Etapa IV: Puesta en valor integral de 18 cuadras en el barrio de Once.",
          "Parque de la Estación: Construcción de edificio de 5200 m2 y plaza de 22.000 m2.",
          "Rehabilitación de Aceras CABA: Mantenimiento de vías peatonales y estaciones de Metrobus."
        ]
      },
      {
        period: "Años 2015 - 2018",
        company: "CPC S.A.",
        position: "Gerente Unidad de Negocios (Arquitectura / Ferroviarias / Saneamiento)",
        description: "Gerenciamiento de proyectos de escala monumental y obras de infraestructura civil pesada.",
        projects: [
          "Shopping Comodoro Rivadavia: Centro comercial de 30.000 m2 en construcción.",
          "Estadio Cubierto Comodoro: Estadio para 10.000 personas (9.500 m2).",
          "Hospital del Bicentenario Garín: Compleio hospitalario de 27.000 m2 y red pluvial.",
          "Muro Costero Hospital Alvear: Protección de 1.5 km con escollerado de roca y hormigón.",
          "Ferroviarios: Renovación de vías tramo Maipú-Dolores (70 km) y paso a nivel Graham Bell.",
          "Gasoducto Awada del Chañar: 42 km de extensión en Neuquén."
        ]
      },
      {
        period: "Años 2003 - 2015",
        company: "RIVA S.A.I.I.C.F.A.",
        position: "Gerente Coordinador de Proyectos de Arquitectura",
        description: "Coordinación técnica y ejecutiva de los proyectos más relevantes de la historia reciente de la empresa.",
        projects: [
          "Centro Cultural Kirchner (CCK): Obra más importante de Argentina (116.000 m2), destacada por National Geographic.",
          "Teatro Colón: Restauración del Foyer Principal, Salón Dorado y adecuaciones estructurales industriales.",
          "Hospital Pasteur (Villa María): Edificio de alta complejidad de 24.000 m2.",
          "Terminal de Micros Córdoba: Nueva terminal de 40.000 m2 totales y 50 dársenas.",
          "Aeropuerto Internacional Córdoba: 25.000 m2 distribuidos en niveles de arribos y partidas.",
          "Barrio Ferreyra: 460 viviendas e infraestructura completa (30.000 m2) en 8 meses.",
          "Barrio Villa Retiro: 638 viviendas sociales (Villa Cornú).",
          "Hospital Carrillo (Bariloche): 18.000 m2 con tecnología sanitaria de punta.",
          "Filial Panamá: Policlínica Aguadulce (14.000 m2), Torre de Oficinas A&D (21 pisos), Hotel NH (20.000 m2), Unidad Judicial Colón."
        ]
      },
      {
        period: "Años 1998 - 2003",
        company: "ECCI / PRETENSA / PASCHINI",
        position: "Jefe de Obra",
        description: "Dirección de obras industriales, puentes y estructuras especiales.",
        projects: [
          "Planta AGD: Montaje de planta de descascarado de maní (6000 m2).",
          "Cemento Minetti: Estructura planta producción Clinker en Yocsina.",
          "Puentes: Río Carcarañá (81m) y Río Conlara (75m) con vigas pretensadas."
        ]
      }
    ],
    notableProjects: [
      { name: "Centro Cultural Kirchner", description: "Complejidad extrema, 116.000 m2, ícono arquitectónico mundial." },
      { name: "Teatro Colón", description: "Restauración patrimonial técnica y acústica." },
      { name: "Polo Educativo Mujica", description: "Infraestructura educativa masiva para integración urbana." },
      { name: "Aeropuerto Taravella", description: "Hub logístico clave en el centro de Argentina." },
      { name: "Terminal de Córdoba", description: "Portal de ingreso a la capital provincial." }
    ],
    education: [
      { degree: "Ingeniero en Construcciones", institution: "Universidad Tecnológica Nacional (UTN) - Facultad Regional Córdoba" },
      { degree: "Bachiller Humanista", institution: "Colegio Nacional de Monserrat" }
    ],
    specialStudies: [
      "Project Manager - Universidad Argentina de Empresas (U.A.D.E.)",
      "Jefatura de Obra - Centro de Ingenieros Córdoba",
      "Logística y Éxito Empresario - A.S.D.E.A. / UTN",
      "Experiencia en Construcciones - Centro de Ingenieros Córdoba",
      "Herramientas CAD Avanzadas - Colegio de Ingenieros Civiles"
    ]
  },
  "gabriel": {
    name: "Gabriel Velásquez",
    role: "Ingeniero Civil",
    image: "/assets/images/gabriel.webp",
    profile: "Ingeniero Civil de perfil técnico-comercial con sólida formación en dirección estratégica de empresas (IAE). Especialista en el gerenciamiento de grandes proyectos de infraestructura, vivienda social masiva y complejos industriales. Experto en el estudio de licitaciones de alta complejidad, incluyendo proyectos de energías renovables, redes de transporte metropolitano y edificios inteligentes.",
    experience: [
      {
        period: "2023 - Diciembre 2024",
        company: "WV COMPAÑÍA CONSTRUCTORA",
        position: "Socio Gerente",
        description: "Dirección técnica, representación técnica y gestión comercial. Responsable de obras de gran envergadura tanto públicas como privadas.",
        projects: [
          "Qiub Palermo: Complejo de 23 pisos, 5 SS de cocheras y arquitectura singular.",
          "Espacio Memoria y Justicia (Campo de Mayo): Archivo histórico, museos y memorial.",
          "Full Técnica: Adaptación y construcción de edificio industrial de 2 plantas (CABA)."
        ]
      },
      {
        period: "Noviembre 2020 - Febrero 2023",
        company: "DIN S.A.",
        position: "Gerente de Construcción",
        description: "Liderazgo de la División Obras Civiles, gestionando proyectos industriales y de Oil & Gas.",
        projects: [
          "Ferri Real Estate: Nave de congelados (4.860 m2) con cámaras frigoríficas.",
          "Juan F Secco (Rosario): Nave industrial con 3 puentes grúa de 150 ton.",
          "Refipampa: Ampliación de refinería en yacimiento Medanitos (La Pampa). Fundaciones de torre de craqueo.",
          "Laboratorio IBC: Ampliación de área logística y pavimentos industriales."
        ]
      },
      {
        period: "2018 - Octubre 2020",
        company: "CONSTRUCTORA SUDAMERICANA S.A.",
        position: "Gerente de Proyectos",
        description: "Gestión de planes de urbanización masiva e infraestructura urbana crítica.",
        projects: [
          "Viviendas YPF (Villa 31): 26 edificios, 1038 Unidades Funcionales (92.000 m2).",
          "Infraestructura Barrio 31: Redes de agua, cloaca, media tensión y pavimentación.",
          "Procrear Estación Buenos Aires: 352 Unidades en torres de hasta 12 pisos (78.000 m2)."
        ]
      },
      {
        period: "1998 - 2014",
        company: "RIVA S.A.I.I.C.F.A.",
        position: "Gerente de Proyecto / Gerente de Obra / Coordinador",
        description: "Larga trayectoria en la ejecución y coordinación de obras icónicas nacionales.",
        projects: [
          "CCK (Ex Correo Central): Re-funcionalización de 110.000 m2 (Gerente de Proyecto UTE).",
          "Casino Rosario: Complejo de 132.000 m2 (Hotel 5*, Casino, Convenciones).",
          "Terminal Santiago del Estero: Edificio terminal y viaducto elevado de 1100 m.",
          "Aeropuertos: Córdoba (Etapas I, II y III), PBB Polisur (HDPE, Steam Boiler, Cracker II).",
          "Vivienda Masiva: Barrio Ferreira (460 Viv), Barrio Villa Retiro (264 Viv).",
          "Industria y Otros: Silo Cargill (60.000 ton), Planta PAC Río Tercero, Nuevo Edificio BCRA (14.462 m2)."
        ]
      },
      {
        period: "1990 - 1998",
        company: "CIAL S.R.L. / VIAL TORNQUIST / UTE CIGAR",
        position: "Supervisor / Jefe de Obra",
        description: "Inicios de carrera en obras viales, minería y pavimentos industriales.",
        projects: [
          "Puente Ruta 51: Supervisor de hormigón estructural.",
          "Mezcla Asfáltica: Elaboración de 25.000 tn en frío para Olavarría.",
          "Silos Moreno: Construcción de pisos y canales de hormigón."
        ]
      }
    ],
    notableProjects: [
      { name: "Centro Cultural del Bicentenario", description: "Gerenciamiento de UTE para el proyecto de restauro más complejo del país." },
      { name: "Urbanización Villa 31", description: "Impacto social a través de la construcción de 1038 viviendas." },
      { name: "Qiub Palermo", description: "Desafío de arquitectura contemporánea y alta densidad urbana." },
      { name: "Complejo Casino Rosario", description: "Obra integral de hotelería y entretenimiento de escala internacional." }
    ],
    education: [
      { degree: "Ingeniero Civil", institution: "Universidad Nacional del Sur (UNS) - Bahía Blanca" },
      { degree: "Bachiller", institution: "Colegio Nacional Tornquist" }
    ],
    specialStudies: [
      "PDEC (Programa Dirección de Empresas de Construcción) - IAE Business School",
      "PCP (Programa Conociendo Personas) - IAE Business School",
      "Postgrado Project Management PMI - Scarpatti & Asoc / Inst. Aeronáutico Cba",
      "Postgrado Dirección de Estructuras de Hormigón Armado - FIUBA",
      "Experto en Licitaciones RER (Red de Expresos Regionales) y Parques Eólicos"
    ]
  }
};

interface CVPrintProps {
  partnerId: string;
  onBack: () => void;
}

const CVPrint: React.FC<CVPrintProps> = ({ partnerId, onBack }) => {
  const data = cvs[partnerId];

  if (!data) return <div className="text-white p-20">CV no encontrado</div>;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans selection:bg-accent/30 overflow-y-auto">
      {/* Print Controls (Hidden on Print) */}
      <div className="print:hidden fixed top-6 right-6 z-50 flex gap-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 bg-[#050e17] text-white rounded-full hover:bg-black transition-all shadow-xl font-bold uppercase text-[10px] tracking-widest"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Volver
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-[#C5B358] text-white rounded-full hover:bg-[#A69542] transition-all shadow-xl font-bold uppercase text-[10px] tracking-widest"
        >
          <span className="material-symbols-outlined text-sm">print</span>
          Guardar PDF
        </button>
      </div>

      {/* A4 Container */}
      <div className="max-w-[900px] mx-auto p-12 md:p-20 bg-white shadow-2xl my-10 print:my-0 print:shadow-none print:max-w-none print:p-12">
        
        {/* Header */}
        <header className="border-b-2 border-[#C5B358] pb-8 mb-12 flex items-center gap-10">
          <div className="w-40 h-40 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0 shadow-sm">
            <img src={data.image} alt={data.name} className="w-full h-full object-cover object-top" />
          </div>
          <div className="flex-1 space-y-3">
            <h1 className="text-5xl font-bold tracking-tight text-[#050e17] uppercase leading-none">{data.name}</h1>
            <p className="text-[#C5B358] font-mono text-lg font-bold tracking-[0.2em]">{data.role}</p>
            <div className="h-1.5 w-24 bg-[#C5B358]"></div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="w-16 h-16 ml-auto mb-3 opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-[#050e17]">
                <path d="M50 0 L100 50 L50 100 L0 50 Z" />
              </svg>
            </div>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Período 1990 - 2024</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Main Column */}
          <div className="md:col-span-2 space-y-12">
            
            {/* Profile */}
            <section className="space-y-6 print:break-inside-avoid">
              <h2 className="text-sm font-bold text-[#C5B358] uppercase tracking-[0.4em] border-l-4 border-[#C5B358] pl-5">Resumen Ejecutivo</h2>
              <p className="text-[14px] leading-relaxed text-gray-700 italic text-justify">
                {data.profile}
              </p>
            </section>

            {/* Experience */}
            <section className="space-y-10">
              <h2 className="text-sm font-bold text-[#C5B358] uppercase tracking-[0.4em] border-l-4 border-[#C5B358] pl-5">Trayectoria Profesional</h2>
              <div className="space-y-12">
                {data.experience.map((exp, i) => (
                  <div key={i} className="space-y-3 group print:break-inside-avoid">
                    <div className="flex justify-between items-baseline border-b border-gray-100 pb-2">
                      <h3 className="font-bold text-base text-[#050e17] uppercase tracking-tight">{exp.company}</h3>
                      <span className="text-[11px] font-mono font-bold text-[#C5B358]">{exp.period}</span>
                    </div>
                    <p className="text-[11px] font-bold text-[#050e17]/70 uppercase tracking-widest">{exp.position}</p>
                    <p className="text-[13px] text-gray-600 leading-relaxed text-justify">{exp.description}</p>
                    {exp.projects && exp.projects.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Proyectos / Logros:</p>
                        <ul className="grid grid-cols-1 gap-1.5 pl-2">
                          {exp.projects.map((proj, pj) => (
                            <li key={pj} className="text-[11px] text-gray-600 flex gap-3 leading-tight">
                              <span className="text-[#C5B358] font-bold">•</span>
                              {proj}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Side Column */}
          <div className="space-y-12">
            
            {/* Notable Projects */}
            <section className="space-y-6 print:break-inside-avoid">
              <h2 className="text-sm font-bold text-[#C5B358] uppercase tracking-[0.4em] border-l-4 border-[#C5B358] pl-5">Hitos Destacados</h2>
              <div className="space-y-5">
                {data.notableProjects.map((proj, i) => (
                  <div key={i} className="space-y-1.5">
                    <h4 className="text-[12px] font-bold text-[#050e17] leading-tight uppercase tracking-tight">{proj.name}</h4>
                    <p className="text-[11px] text-gray-500 leading-snug">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="space-y-6 print:break-inside-avoid">
              <h2 className="text-sm font-bold text-[#C5B358] uppercase tracking-[0.4em] border-l-4 border-[#C5B358] pl-5">Formación</h2>
              <div className="space-y-5">
                {data.education.map((edu, i) => (
                  <div key={i} className="space-y-1.5">
                    <h4 className="text-[12px] font-bold text-[#050e17] leading-tight">{edu.degree}</h4>
                    <p className="text-[10px] text-gray-500 font-mono tracking-tighter">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Special Studies */}
            <section className="space-y-6 print:break-inside-avoid">
              <h2 className="text-sm font-bold text-[#C5B358] uppercase tracking-[0.4em] border-l-4 border-[#C5B358] pl-5">Especialización</h2>
              <ul className="space-y-3">
                {data.specialStudies.map((study, i) => (
                  <li key={i} className="text-[11px] text-gray-600 leading-snug flex gap-3">
                    <span className="text-[#C5B358] font-bold">•</span>
                    {study}
                  </li>
                ))}
              </ul>
            </section>

            {/* Institutional Block */}
            <div className="pt-10 print:break-inside-avoid">
                <div className="p-6 bg-[#050e17] rounded-xl space-y-5 shadow-lg border border-white/10">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#C5B358] rounded flex items-center justify-center text-[#050e17] font-bold text-[12px]">AG+</div>
                        <p className="text-[11px] text-white font-bold tracking-widest uppercase">Perfil Institucional</p>
                    </div>
                    <p className="text-[9px] font-mono text-gray-400 uppercase tracking-widest leading-relaxed">
                        Trayectoria validada y auditada por la dirección técnica de AG Ingenieros Asociados.
                    </p>
                    <div className="h-px w-full bg-white/10"></div>
                    <p className="text-[10px] text-[#C5B358] font-bold tracking-[0.2em] text-center uppercase">www.agingenieros.com.ar</p>
                </div>
            </div>

          </div>
        </div>

        {/* Print Disclaimer */}
        <footer className="mt-20 pt-10 border-t border-gray-100 text-center">
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.5em] font-light">AG+ · Ingenieros Asociados · Argentina · {new Date().getFullYear()}</p>
        </footer>
      </div>
      
      {/* Styling for Print */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 1.5cm;
          }
          body {
            background: white !important;
            color: #1a1a1a !important;
            -webkit-print-color-adjust: exact;
          }
          .min-h-screen {
            min-height: auto !important;
            background: white !important;
          }
          /* Prevent items from being cut between pages */
          section, .group, .print\\:break-inside-avoid {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          header {
            break-after: avoid;
          }
        }
      `}</style>
    </div>
  );
};

export default CVPrint;
