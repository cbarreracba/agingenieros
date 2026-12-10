
import React, { useState, useEffect } from 'react';
import { Project, getProjects, getOptimizedImage, generateSrcSet, getLocalProjects, initialProjects } from './projectData';
import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

interface ActualidadProps {
  onProjectSelect?: (project: Project) => void;
  onNavigate?: (view: string) => void;
}

const Actualidad: React.FC<ActualidadProps> = ({ onProjectSelect, onNavigate }) => {
  const [currentProjects, setCurrentProjects] = useState<Project[]>(() => {
      const all = getLocalProjects();
      const current = all.filter(p => p.isActualidad && p.visible && p.highlighted).slice(0, 4);
      return current.length > 0 ? current : initialProjects.filter(p => p.isActualidad && p.highlighted).slice(0, 4);
  });

  useEffect(() => {
    getProjects().then(all => {
        const updated = all.filter(p => p.isActualidad && p.visible && p.highlighted).slice(0, 4);
        if (JSON.stringify(updated) !== JSON.stringify(currentProjects)) {
            setCurrentProjects(updated);
        }
    });
  }, []);

  if (currentProjects.length === 0) return null;

  return (
    <section className="relative z-30 bg-[#050e17] py-24 overflow-hidden border-t border-white/5">
      {/* Abstract technical background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/5 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-12 bg-accent shadow-[0_0_15px_rgba(197,179,88,0.6)]"></div>
                <span className="text-accent text-[12px] font-black tracking-[0.3em] uppercase">Ecosistema AG+</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight uppercase">
                Nuestra <span className="text-accent font-light inline-block pr-1">Actualidad</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <p className="text-gray-400 font-light text-lg leading-relaxed border-l-2 border-accent/20 pl-6">
                Proyectos en ejecución y gestión activa. La vanguardia de nuestra ingeniería aplicada a los desafíos de hoy.
              </p>
            </ScrollReveal>
          </div>
          
          <ScrollReveal delay={0.6} direction="right">
             <div className="flex items-center gap-4 text-accent/60 text-[12px] font-bold tracking-widest uppercase mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Operaciones en curso
             </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {currentProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1} direction="up">
              <motion.a
                href={getHrefForView('project', project.slug)}
                whileHover={{ y: -10 }}
                className="block group relative bg-[#0a1929]/40 border border-white/5 rounded-xl overflow-hidden hover:border-accent/40 transition-all duration-700 cursor-pointer"
                onClick={(e) => {
                  if (onProjectSelect && isPlainLeftClick(e)) {
                    e.preventDefault();
                    onProjectSelect(project);
                  }
                }}
              >
                <div className="flex flex-col md:flex-row h-full">
                  {/* Image Section */}
                  <div className="md:w-2/5 relative h-48 md:h-auto overflow-hidden">
                    <img
                      src={getOptimizedImage(project.image, 600)}
                      srcSet={generateSrcSet(project.image)}
                      sizes="(max-width: 768px) 100vw, 40vw"
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-700"></div>
                  </div>

                  {/* Content Section */}
                  <div className="md:w-3/5 p-8 flex flex-col justify-between relative">
                    {/* Status Badge */}
                    <div className="absolute top-4 right-6 flex items-center gap-2">
                       <span className="text-[12px] font-black tracking-tighter text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full uppercase">
                         {project.status}
                       </span>
                    </div>

                    <div>
                      <p className="text-accent text-[12px] font-bold tracking-[0.2em] uppercase mb-2 opacity-70 group-hover:opacity-100 transition-opacity">
                        {project.role}
                      </p>
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm font-light leading-relaxed mb-6 line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[12px] text-gray-400 uppercase tracking-widest mb-1">Ubicación</span>
                        <span className="text-[12px] text-gray-300 font-bold">{project.specs.location}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[12px] text-gray-400 uppercase tracking-widest mb-1">Cliente</span>
                        <span className="text-[12px] text-gray-300 font-bold">{project.specs.client}</span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-white/40 text-[12px] font-bold tracking-widest uppercase group-hover:text-accent transition-colors cursor-pointer">
                       VER SEGUIMIENTO <span aria-hidden="true" className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.6} direction="up" width="100%">
          <div className="mt-16 text-center">
            <a
              href={getHrefForView('projects-list')}
              onClick={(e) => {
                sessionStorage.setItem('projects_list_tab', 'actualidad');
                if (onNavigate && isPlainLeftClick(e)) {
                  e.preventDefault();
                  onNavigate('projects-list');
                }
              }}
              className="btn btn-tertiary group mx-auto"
            >
              <div className="absolute inset-0 bg-accent translate-y-[101%] group-hover:translate-y-0 transition-transform duration-700 opacity-10"></div>
              <span className="relative z-10 flex items-center gap-3">
                Ver todos los proyectos <span aria-hidden="true" className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Actualidad;
