import React, { useState, useEffect } from 'react';
import { Project, getProjects, getOptimizedImage, generateSrcSet, getLocalProjects, initialProjects } from './projectData';
import ProjectCard from './ProjectCard';
import ScrollReveal from './ScrollReveal';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

const BG_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuDxjyGeHQLWx1NB5Z4ALpn9JvI56b4ctXVcS_eA_DFUCFN0N-CeUXKZO0eji4AveE8LGkusHezJiTi7OGYdh4on5I6wKHwF4i971xEwVn27yYrdHbxstWwlsgDJar6KbKBg1QQoK0HS5EIR3Qv9PKyNLtqa8wuYgFAowufWNCZZN951Q705k3KTx-Zg-u3vEcTqQciofvKlMARGxZlcAHMjiWZICUdOt2fhjKKvo5jNCPMFuTWm2_q6Bvdv7NfbqwTxvQ70hvmLryc";

export type { Project }; // Export type for compatibility

interface ProjectsProps {
  onProjectSelect?: (project: Project) => void;
  onViewAll?: () => void;
  filterCategory?: 'home' | 'gerenciamiento' | 'desarrollos' | 'construccion';
}

const Projects: React.FC<ProjectsProps> = ({ onProjectSelect, onViewAll, filterCategory = 'home' }) => {
  const isProjectFeatured = (p: Project) => {
      if (!p.visible) return false;
      switch (filterCategory) {
          case 'gerenciamiento': return p.highlightedGerenciamiento;
          case 'desarrollos': return p.highlightedDesarrollos;
          case 'construccion': return p.highlightedConstruccion;
          case 'home':
          default:
              return p.highlighted && !p.isActualidad;
      }
  };

  const [featuredProjects, setFeaturedProjects] = useState<Project[]>(() => {
      const all = getLocalProjects();
      const featured = all.filter(isProjectFeatured).slice(0, 6);
      return featured.length > 0 ? featured : initialProjects.filter(isProjectFeatured).slice(0, 6);
  });
  
  useEffect(() => {
    getProjects().then(all => {
        const updated = all.filter(isProjectFeatured).slice(0, 6);
        if (JSON.stringify(updated) !== JSON.stringify(featuredProjects)) {
            setFeaturedProjects(updated);
        }
    });
  }, [filterCategory]);

  return (
    <section id="proyectos" className="relative z-30 bg-primary py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-primary/40 z-10 mix-blend-multiply"></div>
        <img
          alt=""
          aria-hidden="true"
          className="w-full h-[150%] -top-[25%] object-cover grayscale will-change-transform"
          src={getOptimizedImage(BG_URL, 1200)}
          srcSet={generateSrcSet(BG_URL)}
          sizes="100vw"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary z-20"></div>
      </div>

      <div className="relative z-30 max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-8 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
                <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase text-shadow-glow">Portfolio Seleccionado</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight leading-tight uppercase">
                Experiencia que <span className="text-accent">respalda</span> cada decisión
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <p className="text-gray-300 font-light text-lg leading-relaxed border-l-2 border-accent pl-6">
                AG+ nace de la trayectoria acumulada de nuestros socios en la gestión de las obras más emblemáticas de la región. Los proyectos aquí presentados reflejan décadas de liderazgo técnico en desafíos de gran escala, consolidando el estándar de precisión que hoy define nuestro método de trabajo.
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard 
              key={project.id}
              project={project}
              index={index}
              isVisible={true} // Now handled by Framer internally
              onProjectSelect={onProjectSelect}
            />
          ))}
        </div>

        <ScrollReveal delay={0.6} direction="up" width="100%">
          <div className="mt-20 text-center">
            <a
              href={getHrefForView('projects-list')}
              onClick={(e) => {
                if (onViewAll && isPlainLeftClick(e)) {
                  e.preventDefault();
                  onViewAll();
                }
              }}
              className="btn btn-tertiary group mx-auto"
            >
              <div className="absolute inset-0 bg-accent translate-y-[101%] group-hover:translate-y-0 transition-transform duration-700 opacity-10"></div>
              <span className="relative z-10 flex items-center gap-3">
                Ver toda la trayectoria <span aria-hidden="true" className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Projects;