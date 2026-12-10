import React from 'react';

interface BrochureProps {
  onBack: () => void;
}

const PageHeader = ({ title, bgUrl }: { title: string, bgUrl: string }) => (
    <div className="-mx-16 -mt-16 mb-12 h-[240px] relative shrink-0">
       <img src={bgUrl} alt={title} className="w-full h-full object-cover grayscale opacity-50" />
       <div className="absolute inset-0 bg-[#050e17]/80 mix-blend-multiply"></div>
       <div className="absolute inset-0 bg-gradient-to-t from-[#050e17] via-transparent to-transparent opacity-80"></div>
       <div className="absolute top-12 right-16">
          <img src="/assets/images/logohead.svg" alt="AG+" className="w-32 opacity-100" />
       </div>
       <div className="absolute bottom-10 left-16 z-10">
          <div className="w-12 h-1 bg-[#C5B358] mb-4"></div>
          <h2 className="text-4xl font-bold tracking-tight text-white uppercase">{title}</h2>
       </div>
    </div>
);

const Brochure: React.FC<BrochureProps> = ({ onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-300 text-[#050e17] font-sans selection:bg-[#C5B358]/30 overflow-y-auto pb-20 pt-10">
      
      {/* Print Controls */}
      <div className="print:hidden fixed top-6 right-6 z-50 flex gap-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 bg-white text-[#050e17] rounded-full hover:bg-gray-100 transition-all shadow-xl font-bold uppercase text-[10px] tracking-widest border border-gray-200"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Volver
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-[#050e17] text-white rounded-full hover:bg-black transition-all shadow-xl font-bold uppercase text-[10px] tracking-widest"
        >
          <span className="material-symbols-outlined text-sm">print</span>
          Descargar PDF
        </button>
      </div>

      {/* --- PAGE 1: COVER --- */}
      <div className="a4-page relative bg-[#050e17] mx-auto my-10 shadow-2xl overflow-hidden print:my-0 print:shadow-none flex flex-col justify-center px-16" style={{ width: '210mm', height: '297mm' }}>
        
        {/* Abstract Dark Background similar to Hero */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1929] via-[#06101a] to-[#020406] z-0"></div>
        <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-[#C5B358]/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>

        <div className="relative z-10 w-full mb-auto mt-16">
            <img src="/assets/images/logohead.svg" alt="AG+" className="w-48 mb-12" />
        </div>

        <div className="relative z-10 w-full">
            {/* Tagline */}
            <div className="flex items-center gap-3 mb-6">
               <div className="h-[2px] w-12 bg-[#C5B358]"></div>
               <p className="text-[#C5B358] text-[10px] font-bold tracking-[0.25em] uppercase">
                 Ingeniería • Construcción • Gerenciamiento
               </p>
            </div>

            {/* H1 Title */}
            <h1 className="text-5xl font-bold text-white leading-[1.1] mb-6 tracking-tight uppercase max-w-xl">
               Gestión profesional en obras y proyectos
            </h1>
            <div className="h-[3px] w-24 bg-[#C5B358] mb-8"></div>

            {/* Description */}
            <p className="text-gray-300 text-sm font-light leading-relaxed max-w-lg border-l-[3px] border-[#C5B358]/40 pl-6 mb-12">
               Respaldamos cada decisión con más de 30 años de experiencia en obras de gran escala. Aportamos estructura, método y trazabilidad técnica para asegurar la excelencia en proyectos de alta complejidad.
            </p>

            {/* Icon Tags (Grid) */}
            <div className="flex flex-wrap gap-4 max-w-xl">
               {[
                 { icon: 'engineering', text: 'Gerenciamiento de obras' },
                 { icon: 'tips_and_updates', text: 'Consultoría de ingeniería' },
                 { icon: 'architecture', text: 'Dirección técnica' },
                 { icon: 'verified', text: 'Auditoría' },
                 { icon: 'payments', text: 'Gestión económica' },
               ].map((item, idx) => (
                 <div key={idx} className="px-4 py-2 rounded-full flex items-center gap-2 border border-white/10 bg-white/5">
                   <span className="material-symbols-outlined text-[#C5B358] text-sm">
                     {item.icon}
                   </span>
                   <span className="text-[9px] font-bold tracking-widest text-white/90 uppercase">
                     {item.text}
                   </span>
                 </div>
               ))}
            </div>
        </div>

        <div className="relative z-10 w-full mt-auto mb-16 flex justify-between items-end border-t border-white/20 pt-8">
            <div>
               <p className="text-white font-bold text-xs uppercase tracking-widest mb-1">Dossier Institucional</p>
               <p className="text-[#C5B358] text-[10px] font-mono tracking-widest uppercase">AG+ Ingenieros Asociados</p>
            </div>
            <div className="text-right">
               <p className="text-gray-400 text-[10px] font-mono">www.agingenieros.com.ar</p>
            </div>
        </div>
      </div>

      {/* --- PAGE 2: IDENTIDAD --- */}
      <div className="a4-page relative bg-white mx-auto my-10 shadow-2xl overflow-hidden print:my-0 print:shadow-none p-16 flex flex-col" style={{ width: '210mm', height: '297mm' }}>
        
        <PageHeader title="Identidad" bgUrl="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1200" />

        <div className="flex-1 flex flex-col">
            {/* Quiénes Somos */}
            <div className="grid grid-cols-12 gap-8 mb-16 mt-8">
                <div className="col-span-4">
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#050e17]">Quiénes Somos</h3>
                    <div className="w-8 h-px bg-[#C5B358] mt-3"></div>
                </div>
                <div className="col-span-8">
                    <p className="text-[22px] font-light text-[#050e17] leading-relaxed mb-6">
                       AG+ acompaña obras y proyectos desde una lógica de gestión profesional orientada al control, la trazabilidad y la toma de decisiones con respaldo técnico.
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                       Integramos criterio técnico y análisis económico para intervenir con estructura, método y capacidad de control en cada etapa, asegurando el cumplimiento de los objetivos.
                    </p>
                </div>
            </div>

            {/* Pilares - Dark Cards */}
            <div className="grid grid-cols-2 gap-4 mt-auto">
                {[
                  { t: 'Obras', icon: 'construction' },
                  { t: 'Ingeniería', icon: 'engineering' },
                  { t: 'Auditoría', icon: 'fact_check' },
                  { t: 'Gestión Económica', icon: 'payments' }
                ].map(p => (
                   <div key={p.t} className="bg-[#09131c] border border-[#1a2634] p-8 flex flex-col rounded-sm">
                      <span className="material-symbols-outlined text-[#C5B358] text-3xl mb-6">{p.icon}</span>
                      <p className="font-bold text-white text-[11px] uppercase tracking-widest">{p.t}</p>
                   </div>
                ))}
            </div>
        </div>
      </div>

      {/* --- PAGE 3: ÁREAS DE NEGOCIO --- */}
      <div className="a4-page relative bg-white mx-auto my-10 shadow-2xl overflow-hidden print:my-0 print:shadow-none p-16 flex flex-col" style={{ width: '210mm', height: '297mm' }}>
        
        <PageHeader title="Áreas de Negocio" bgUrl="https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80&w=1200" />

        <div className="flex-1 flex flex-col mt-8">
            <div className="grid grid-cols-1 gap-8">
                {/* Area 01 */}
                <div className="p-8 bg-gray-50 border border-gray-200 flex gap-8 items-center">
                    <span className="text-7xl font-bold text-gray-200 leading-none">01</span>
                    <div>
                        <h4 className="font-bold text-[#050e17] mb-2 leading-tight uppercase text-lg">Gerenciamiento y Consultoría</h4>
                        <div className="h-px w-12 bg-[#C5B358] mb-3"></div>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-lg">Control, trazabilidad y toma de decisiones en obras de alta complejidad. Aseguramos la correcta ejecución presupuestaria y técnica.</p>
                    </div>
                </div>
                {/* Area 02 */}
                <div className="p-8 bg-gray-50 border border-gray-200 flex gap-8 items-center">
                    <span className="text-7xl font-bold text-gray-200 leading-none">02</span>
                    <div>
                        <h4 className="font-bold text-[#050e17] mb-2 leading-tight uppercase text-lg">Desarrollos Inmobiliarios</h4>
                        <div className="h-px w-12 bg-[#C5B358] mb-3"></div>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-lg">Del análisis de locación a la comercialización. Aportamos valor en proyectos propios y en sociedad garantizando rentabilidad.</p>
                    </div>
                </div>
                {/* Area 03 */}
                <div className="p-8 bg-gray-50 border border-gray-200 flex gap-8 items-center">
                    <span className="text-7xl font-bold text-gray-200 leading-none">03</span>
                    <div>
                        <h4 className="font-bold text-[#050e17] mb-2 leading-tight uppercase text-lg">Obras y Construcción</h4>
                        <div className="h-px w-12 bg-[#C5B358] mb-3"></div>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-lg">Ejecución integral bajo modelo EPC, logística, ingeniería y administración de obra para clientes exigentes.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* --- PAGE 4: MÉTODO DE TRABAJO --- */}
      <div className="a4-page relative bg-white mx-auto my-10 shadow-2xl overflow-hidden print:my-0 print:shadow-none p-16 flex flex-col" style={{ width: '210mm', height: '297mm' }}>
        
        <PageHeader title="Método de Trabajo" bgUrl="https://images.unsplash.com/photo-1590059132213-f91590b121bc?auto=format&fit=crop&q=80&w=1200" />
        
        <p className="text-2xl font-light text-[#050e17] mb-12 max-w-2xl mt-4">
           Procedimientos claros y trazabilidad total para asegurar resultados.
        </p>

        <div className="flex-1 flex flex-col gap-6">
            {[
              { id: '01', title: 'Evaluación Inicial', desc: 'Relevamiento técnico y económico del proyecto. Identificación de riesgos, brechas y oportunidades antes de iniciar cualquier intervención.' },
              { id: '02', title: 'Planificación técnica y económica', desc: 'Desarrollo del plan de ejecución, cronograma de hitos, presupuesto base y estructura de seguimiento. Alineación desde el primer día.' },
              { id: '03', title: 'Seguimiento y control', desc: 'Monitoreo continuo de avance físico y económico. Informes periódicos con desvíos, alertas tempranas y toma de decisiones reales.' },
              { id: '04', title: 'Cierre y evaluación', desc: 'Verificación de entregables, gestión de documentación final y lecciones aprendidas. Cierre técnico y económico comprobable.' }
            ].map(step => (
                <div key={step.id} className="flex border border-gray-300 bg-gray-50 p-6 relative overflow-hidden items-center">
                   <div className="w-24 flex items-center justify-center mr-6">
                      <span className="text-5xl font-bold text-[#C5B358]">{step.id}</span>
                   </div>
                   <div className="flex-1 border-l border-gray-300 pl-8">
                      <h3 className="text-lg font-bold text-[#050e17] uppercase tracking-tight mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                   </div>
                </div>
            ))}
        </div>
      </div>

      {/* --- PAGE 5: PROYECTOS DESTACADOS --- */}
      <div className="a4-page relative bg-white mx-auto my-10 shadow-2xl overflow-hidden print:my-0 print:shadow-none p-16 flex flex-col" style={{ width: '210mm', height: '297mm' }}>
        
        <PageHeader title="Proyectos Clave" bgUrl="https://images.unsplash.com/photo-1541888946425-d81bb1930060?auto=format&fit=crop&q=80&w=1200" />

        {/* Top Image Grid (3x3 style) */}
        <div className="flex-1 grid grid-cols-2 gap-4 bg-white">
            <div className="aspect-square bg-gray-200 relative group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800" alt="CCK" className="w-full h-full object-cover grayscale transition-all duration-700" />
                <div className="absolute inset-0 bg-[#050e17]/80 flex flex-col justify-end p-8">
                    <div className="w-8 h-px bg-[#C5B358] mb-4"></div>
                    <h3 className="font-bold text-white text-2xl leading-tight mb-2 uppercase">Palacio Libertad</h3>
                    <p className="text-xs text-gray-300 uppercase tracking-widest">Infraestructura Cultural</p>
                </div>
            </div>
            
            <div className="aspect-square bg-gray-200 relative group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800" alt="Teatro Colon" className="w-full h-full object-cover grayscale transition-all duration-700" />
                <div className="absolute inset-0 bg-[#050e17]/80 flex flex-col justify-end p-8">
                    <div className="w-8 h-px bg-[#C5B358] mb-4"></div>
                    <h3 className="font-bold text-white text-2xl leading-tight mb-2 uppercase">Teatro Colón</h3>
                    <p className="text-xs text-gray-300 uppercase tracking-widest">Patrimonio Histórico</p>
                </div>
            </div>

            <div className="aspect-square bg-gray-200 relative group overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1586773860418-d3b9797d163a?auto=format&fit=crop&q=80&w=800" alt="Hospital Pasteur" className="w-full h-full object-cover grayscale transition-all duration-700" />
                 <div className="absolute inset-0 bg-[#050e17]/80 flex flex-col justify-end p-8">
                    <div className="w-8 h-px bg-[#C5B358] mb-4"></div>
                    <h3 className="font-bold text-white text-2xl leading-tight mb-2 uppercase">Hospital Pasteur</h3>
                    <p className="text-xs text-gray-300 uppercase tracking-widest">Alta Complejidad</p>
                </div>
            </div>

            <div className="aspect-square bg-[#C5B358] p-8 flex flex-col justify-center items-center text-center text-[#050e17]">
                <span className="material-symbols-outlined text-6xl mb-6 opacity-80">account_balance</span>
                <h3 className="text-7xl font-bold mb-4">110+</h3>
                <p className="text-[13px] uppercase tracking-widest font-bold border-t border-[#050e17]/20 pt-4 w-full">Obras Totales<br/>Gestionadas</p>
            </div>
        </div>
      </div>

      {/* --- PAGE 6: EXECUTIVE LEADERSHIP & CONTACT --- */}
      <div className="a4-page relative bg-white mx-auto my-10 shadow-2xl overflow-hidden print:my-0 print:shadow-none flex flex-col" style={{ width: '210mm', height: '297mm' }}>
         
         <div className="px-16 pt-16">
            <PageHeader title="Directorio" bgUrl="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200" />
         </div>
         
         <div className="px-16 pt-4 flex-1 flex flex-col">
            {/* Leadership Grid */}
            <div className="grid grid-cols-2 gap-8 mb-auto">
               <div className="flex flex-col border border-gray-200 p-6 bg-gray-50">
                  <div className="h-[240px] bg-gray-200 mb-6 overflow-hidden relative">
                     <img src="/assets/images/ariel.webp" alt="Ariel Bevilacqua" className="w-full h-full object-cover object-[center_20%] grayscale" />
                     <div className="absolute inset-0 bg-[#050e17]/20"></div>
                  </div>
                  <h3 className="font-bold text-lg text-[#050e17] uppercase">Ariel Bevilacqua</h3>
                  <p className="text-[#C5B358] text-[10px] uppercase tracking-widest font-bold mb-4">Ingeniero en Construcciones</p>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    Experiencia en dirección y gerenciamiento de obras complejas en sectores hospitalarios, culturales, aeroportuarios e infraestructura. Perfil orientado a la producción y control de proyecto.
                  </p>
               </div>
               <div className="flex flex-col border border-gray-200 p-6 bg-gray-50">
                  <div className="h-[240px] bg-gray-200 mb-6 overflow-hidden relative">
                     <img src="/assets/images/gabriel.webp" alt="Gabriel Velásquez" className="w-full h-full object-cover object-[center_20%] grayscale" />
                     <div className="absolute inset-0 bg-[#050e17]/20"></div>
                  </div>
                  <h3 className="font-bold text-lg text-[#050e17] uppercase">Gabriel Velásquez</h3>
                  <p className="text-[#C5B358] text-[10px] uppercase tracking-widest font-bold mb-4">Ingeniero Civil</p>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    Trayectoria en proyectos de infraestructura, vivienda, industria y obras de gran escala. Su experiencia incluye desarrollo técnico, análisis de alternativas y procesos de obra.
                  </p>
               </div>
            </div>

            {/* CTA & Contact Block */}
            <div className="mt-8 mb-16 bg-[#09131c] text-white p-12 grid grid-cols-2 gap-8">
               <div>
                  <h2 className="text-2xl font-bold uppercase tracking-tighter mb-4">Contacto</h2>
                  <div className="h-px w-16 bg-[#C5B358] mb-6"></div>
                  <p className="text-gray-400 text-[11px] leading-relaxed max-w-sm">
                     Si busca asegurar la rentabilidad y ejecución de su próximo desarrollo, nuestro equipo está listo para intervenir.
                  </p>
               </div>
               <div className="flex flex-col justify-center gap-6">
                  <div>
                     <p className="text-[#C5B358] text-[10px] uppercase tracking-widest font-bold mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">location_on</span> Sede Central
                     </p>
                     <p className="text-white text-xs font-mono">Av. Alicia Moreau de Justo 1200, Piso 4<br/>C1107 CABA, Argentina</p>
                  </div>
                  <div>
                     <p className="text-[#C5B358] text-[10px] uppercase tracking-widest font-bold mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">mail</span> Directo
                     </p>
                     <p className="text-white text-xs font-mono">+54 11 3235 3357<br/>info@agingenieros.com.ar</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Styling for Print */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .min-h-screen {
            min-height: auto !important;
            background: white !important;
            padding: 0 !important;
          }
          .a4-page {
             margin: 0 !important;
             box-shadow: none !important;
             page-break-after: always;
             overflow: hidden !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Brochure;
