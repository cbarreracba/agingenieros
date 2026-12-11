import React from 'react';
import { motion } from 'framer-motion';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

interface BusinessAreasProps {
  onNavigate?: (view: string) => void;
}

const BusinessAreas: React.FC<BusinessAreasProps> = ({ onNavigate }) => {
  const handleUnitClick = (e: React.MouseEvent, view: string) => {
    if (onNavigate && isPlainLeftClick(e)) {
      e.preventDefault();
      onNavigate(view);
    }
  };

  return (
    <section className="py-32 bg-[#0a1929] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6 uppercase">
              Áreas de <span className="text-accent">negocio</span>
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto mb-8"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Especialización técnica aplicada a tres ejes fundamentales de la construcción y el desarrollo.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Unit 01 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a 
              className="group relative block h-full p-10 rounded-2xl bg-white/[0.03] border border-white/10 transition-all duration-500 hover:border-accent/40 hover:-translate-y-2 overflow-hidden shadow-2xl" 
              href={getHrefForView('gerenciamiento')}
              onClick={(e) => handleUnitClick(e, 'gerenciamiento')}
            >
              <span aria-hidden="true" className="absolute -bottom-3 right-4 text-8xl font-bold font-mono text-white/[0.07] pointer-events-none select-none leading-none group-hover:text-accent/[0.12] transition-colors duration-500">
                01
              </span>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform duration-500 border border-accent/20">
                  <span aria-hidden="true" className="material-symbols-outlined text-4xl">engineering</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors duration-300 uppercase tracking-tight">
                  Gerenciamiento y Consultoría
                </h3>
                <p className="text-gray-400 leading-relaxed mb-8 font-light">
                  Control, trazabilidad y toma de decisiones en obras de alta complejidad.
                </p>
                <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
                  <span>Explorar Gerenciamiento</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-lg translate-x-0 group-hover:translate-x-2 transition-transform duration-500">
                    arrow_forward
                  </span>
                </div>
              </div>
            </a>
          </motion.div>

          {/* Unit 02 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <a 
              className="group relative block h-full p-10 rounded-2xl bg-white/[0.03] border border-white/10 transition-all duration-500 hover:border-accent/40 hover:-translate-y-2 overflow-hidden shadow-2xl" 
              href={getHrefForView('desarrollos')}
              onClick={(e) => handleUnitClick(e, 'desarrollos')}
            >
              <span aria-hidden="true" className="absolute -bottom-3 right-4 text-8xl font-bold font-mono text-white/[0.07] pointer-events-none select-none leading-none group-hover:text-accent/[0.12] transition-colors duration-500">
                02
              </span>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform duration-500 border border-accent/20">
                  <span aria-hidden="true" className="material-symbols-outlined text-4xl">apartment</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors duration-300 uppercase tracking-tight">
                  Desarrollos Inmobiliarios
                </h3>
                <p className="text-gray-400 leading-relaxed mb-8 font-light">
                  Del análisis de locación a la comercialización. Proyectos propios y en sociedad.
                </p>
                <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
                  <span>Explorar Desarrollos</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-lg translate-x-0 group-hover:translate-x-2 transition-transform duration-500">
                    arrow_forward
                  </span>
                </div>
              </div>
            </a>
          </motion.div>

          {/* Unit 03 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a 
              className="group relative block h-full p-10 rounded-2xl bg-white/[0.03] border border-white/10 transition-all duration-500 hover:border-accent/40 hover:-translate-y-2 overflow-hidden shadow-2xl" 
              href={getHrefForView('construccion')}
              onClick={(e) => handleUnitClick(e, 'construccion')}
            >
              <span aria-hidden="true" className="absolute -bottom-3 right-4 text-8xl font-bold font-mono text-white/[0.07] pointer-events-none select-none leading-none group-hover:text-accent/[0.12] transition-colors duration-500">
                03
              </span>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform duration-500 border border-accent/20">
                  <span aria-hidden="true" className="material-symbols-outlined text-4xl">construction</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-accent transition-colors duration-300 uppercase tracking-tight">
                  Obras y Construcción
                </h3>
                <p className="text-gray-400 leading-relaxed mb-8 font-light">
                  Ejecución integral bajo modelo EPC, entre otras modalidades de construcción. Logística, ingeniería y administración de obra.
                </p>
                <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
                  <span>Explorar Construcción</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-lg translate-x-0 group-hover:translate-x-2 transition-transform duration-500">
                    arrow_forward
                  </span>
                </div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BusinessAreas;
