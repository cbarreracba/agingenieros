import { motion } from 'framer-motion';
import SEO from './SEO';
import ScrollReveal from './ScrollReveal';

interface MethodProps {
  isSection?: boolean;
  onNavigate?: (view: string) => void;
}

const steps = [
  { 
    id: '01', 
    title: 'Diagnóstico inicial',
    icon: 'troubleshoot',
    desc: 'Se releva el estado de situación del proyecto, se identifican necesidades, condicionantes y riesgos, y se establece un primer marco de lectura para definir prioridades y criterios de intervención.',
    delay: '0ms'
  },
  { 
    id: '02', 
    title: 'Planificación técnica y económica',
    icon: 'architecture',
    desc: 'Se ordena el alcance del trabajo, se estructura la lógica de ejecución y se desarrolla el presupuesto de obra base cero como referencia para la gestión económica del proyecto.',
    delay: '200ms'
  },
  { 
    id: '03', 
    title: 'Seguimiento y control',
    icon: 'monitoring',
    desc: 'Se monitorea el avance, se revisan desvíos y se generan Informes de Gestión Económica (IGE) para aportar visibilidad sobre la evolución técnica y financiera de la obra o proyecto.',
    delay: '400ms'
  },
  { 
    id: '04', 
    title: 'Cierre y evaluación',
    icon: 'verified_user',
    desc: 'Se consolida la información final, se emite el informe de cierre y se analiza el resultado económico del proyecto para obtener conclusiones útiles y trazabilidad del proceso realizado.',
    delay: '600ms'
  },
];

const Method: React.FC<MethodProps> = ({ isSection = false, onNavigate }) => {

  if (isSection) {
    // ==========================
    // HOME SECTION VIEW (Summary)
    // ==========================
    return (
      <section id="metodo" className="relative z-30 py-32 bg-[#050e17] overflow-hidden">
        {/* Background Decor */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent"></div>
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'linear-gradient(rgba(197,179,88,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(197,179,88,0.03) 1px, transparent 1px)', 
            backgroundSize: '100px 100px' 
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal width="100%">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
                Nuestro <span className="text-accent">Método</span>
              </h2>
              <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
                Procedimientos claros y trazabilidad total para asegurar resultados.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative p-8 bg-white/[0.03] border border-white/10 rounded-2xl transition-all duration-500 transform hover:bg-white/[0.05] hover:border-accent/40 hover:-translate-y-2 overflow-hidden"
              >
                {/* Subtle Background Number */}
                <span className="absolute -bottom-6 -right-4 text-9xl font-bold text-white/[0.03] select-none pointer-events-none group-hover:text-accent/[0.05] transition-colors duration-500">
                  {step.id}
                </span>

                <motion.div 
                  whileHover={{ rotate: 360, backgroundColor: "#C5B358", color: "#050e17" }}
                  transition={{ duration: 0.8 }}
                  className="w-14 h-14 flex items-center justify-center rounded-xl bg-accent/5 border border-accent/20 transition-all mb-6 text-accent relative z-10"
                >
                  <span className="material-symbols-outlined text-2xl" aria-label={step.title}>{step.icon}</span>
                </motion.div>
                <h3 className="text-white font-bold text-lg mb-0 tracking-tight group-hover:text-accent transition-colors relative z-10">{step.title}</h3>
              </motion.div>
            ))}
          </div>

          <ScrollReveal delay={0.6} width="100%">
            <div className="mt-16 text-center">
              <button 
                onClick={() => onNavigate?.('method')}
                className="group inline-flex items-center gap-3 text-accent text-xs font-bold uppercase tracking-[0.3em] hover:text-white active:scale-95 transition-all"
              >
                <span>Ver proceso completo</span>
                <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-700">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  // ==========================
  // FULL PAGE VIEW (Internal)
  // ==========================
  return (
    <section id="metodo-full" className="relative z-30 pt-44 pb-32 bg-[#050e17] overflow-hidden">
      <SEO 
        title="Nuestro Método" 
        description="Descubre nuestro proceso de trabajo en 4 etapas: Diagnóstico, Planificación, Ejecución y Entrega Final."
      />
      {/* Background HUD Layer */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-24 text-center">
          <ScrollReveal direction="down" width="100%">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-[2px] w-8 bg-accent"></div>
              <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">Metodología AGMAS</span>
              <div className="h-[2px] w-8 bg-accent"></div>
            </div>
          </ScrollReveal>
          
          <div className="overflow-hidden mb-8">
            <motion.h1 
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] as any }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-none uppercase"
            >
              MÉTODO DE <span className="text-accent">TRABAJO</span>
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.p 
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.33, 1, 0.68, 1] as any }}
              viewport={{ once: true }}
              className="text-gray-400 text-xl font-light max-w-3xl leading-relaxed mx-auto"
            >
              Nuestra forma de intervención garantiza que cada proyecto avance con estructura técnica y previsibilidad financiera.
            </motion.p>
          </div>
        </div>

        <div className="relative space-y-32">
          {/* Vertical Axis Line - Drawing dynamically */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute left-[31px] md:left-[39px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-accent/40 via-accent/20 to-transparent origin-top"
          ></motion.div>

          {steps.map((step, idx) => (
            <motion.div 
              key={step.id} 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="relative flex items-start gap-8 md:gap-16 group overflow-hidden py-4"
            >
              {/* Massive Background Number */}
              <span className="absolute -top-12 -right-8 text-[12rem] md:text-[20rem] font-bold text-white/[0.02] select-none pointer-events-none group-hover:text-accent/[0.04] transition-colors duration-1000">
                {step.id}
              </span>
              {/* Vertical Dot/Icon */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[#0a1929] border border-white/10 flex items-center justify-center group relative overflow-hidden">
                  <span className="absolute -top-2 -right-2 text-[10px] font-mono text-accent/40">{step.id}</span>
                  <span className="material-symbols-outlined text-3xl md:text-4xl text-accent relative z-10" aria-label={step.title}>{step.icon}</span>
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="absolute inset-0 bg-accent/5 rounded-2xl"
                  ></motion.div>
                </div>
              </div>

              {/* Content Block */}
              <div className="pt-2 md:pt-4 max-w-3xl">
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                  {step.title}
                </h2>
                <p className="text-lg md:text-2xl text-gray-300 font-light leading-relaxed">
                  {step.desc}
                </p>
                
                {/* Tech Details Decor */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px w-12 bg-accent/20"></div>
                  <span className="text-[10px] font-mono text-accent/40 uppercase tracking-[0.3em]">Hito_Operativo_{step.id}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Callout */}
        <ScrollReveal delay={0.8} width="100%">
          <div className="mt-32 p-12 rounded-3xl border border-white/5 bg-white/[0.01] backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="text-6xl md:text-8xl font-bold text-white/5 select-none font-mono">AG+</div>
              <p className="text-gray-400 text-xl md:text-2xl font-light text-center md:text-left leading-snug">
                Un método que no solo supervisa tareas, sino que aporta <span className="text-accent font-bold">ESTRUCTURA Y CAPACIDAD DE CONTROL</span> real sobre cada fase del proyecto.
              </p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Method;