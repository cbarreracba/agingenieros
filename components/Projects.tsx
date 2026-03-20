import React, { useState, useEffect, useRef } from 'react';
import { Project, getProjects, getOptimizedImage, getLocalProjects, initialProjects } from './projectData';
import ProjectCard from './ProjectCard';

export type { Project }; // Export type for compatibility

interface ProjectsProps {
  onProjectSelect?: (project: Project) => void;
  onViewAll?: () => void; // New prop
}

const Projects: React.FC<ProjectsProps> = ({ onProjectSelect, onViewAll }) => {
  // Initialize immediately with Local Storage data (Instant Load), fallback to initialProjects
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>(() => {
      const all = getLocalProjects();
      const featured = all.filter(p => p.highlighted && p.visible).slice(0, 3);
      return featured.length > 0 ? featured : initialProjects.filter(p => p.highlighted && p.visible).slice(0, 3);
  });
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fetch latest from API in background and update if changed
    getProjects().then(all => {
        const updated = all.filter(p => p.highlighted && p.visible).slice(0, 3);
        // Simple JSON comparison to avoid unnecessary re-renders
        if (JSON.stringify(updated) !== JSON.stringify(featuredProjects)) {
            setFeaturedProjects(updated);
        }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="proyectos" ref={sectionRef} className="relative z-30 bg-primary py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-primary/40 z-10 mix-blend-multiply"></div>
        <img
          alt="Architectural background"
          className="w-full h-[150%] -top-[25%] object-cover grayscale will-change-transform"
          src={getOptimizedImage("https://lh3.googleusercontent.com/aida-public/AB6AXuDxjyGeHQLWx1NB5Z4ALpn9JvI56b4ctXVcS_eA_DFUCFN0N-CeUXKZO0eji4AveE8LGkusHezJiTi7OGYdh4on5I6wKHwF4i971xEwVn27yYrdHbxstWwlsgDJar6KbKBg1QQoK0HS5EIR3Qv9PKyNLtqa8wuYgFAowufWNCZZN951Q705k3KTx-Zg-u3vEcTqQciofvKlMARGxZlcAHMjiWZICUdOt2fhjKKvo5jNCPMFuTWm2_q6Bvdv7NfbqwTxvQ70hvmLryc", 1920)}
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary z-20"></div>
      </div>

      <div className="relative z-30 max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className={`flex items-center gap-3 mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="h-[2px] w-8 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
              <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase text-shadow-glow">Portfolio Seleccionado</span>
            </div>
            <h2 className={`text-3xl md:text-5xl font-bold text-white mb-6 transition-all duration-1000 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Proyectos <span className="text-accent">destacados</span>
            </h2>
            <p className={`text-gray-400 font-light text-lg leading-relaxed transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Gestionamos la complejidad de las obras más emblemáticas de la región. Hitos de la ingeniería argentina donde la precisión técnica se encuentra con la escala monumental.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard 
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
              onProjectSelect={onProjectSelect}
            />
          ))}
        </div>

        <div className={`mt-20 text-center transition-all duration-1000 ease-out delay-[800ms] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button 
            onClick={onViewAll}
            className="inline-flex items-center gap-3 text-accent border border-accent/30 px-8 py-3 rounded hover:bg-accent hover:text-primary transition-all duration-500 ease-luxury uppercase tracking-widest text-xs font-bold group shadow-[0_0_20px_rgba(197,179,88,0.1)] hover:shadow-[0_0_30px_rgba(197,179,88,0.4)]"
          >
            VER TODOS LOS PROYECTOS
            <span className="material-symbols-outlined text-base transition-transform duration-500 ease-luxury group-hover:translate-x-1">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;