import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Project, getProjects, getOptimizedImage, generateSrcSet, getLocalProjects, initialProjects } from './projectData';
import SEO from './SEO';
import ImageWithSkeleton from './ImageWithSkeleton';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectsListProps {
  onProjectSelect: (project: Project) => void;
}

const ProjectCardSkeleton = () => (
  <div className="h-[450px] bg-surface-dark rounded-xl border border-white/5 overflow-hidden relative animate-pulse">
    <div className="absolute inset-0 bg-white/5"></div>
    <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end">
      <div className="flex gap-2 mb-3">
        <div className="h-5 w-24 bg-white/10 rounded-sm"></div>
      </div>
      <div className="h-8 w-3/4 bg-white/10 rounded mb-4"></div>
      <div className="h-[1px] w-12 bg-white/10 mb-3"></div>
      <div className="h-4 w-full bg-white/10 rounded mb-2"></div>
      <div className="h-4 w-2/3 bg-white/10 rounded mb-4"></div>
      <div className="h-3 w-20 bg-white/10 rounded mt-2"></div>
    </div>
  </div>
);

const ProjectCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <article
        ref={cardRef}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative aspect-square bg-surface-dark cursor-pointer overflow-hidden rounded-xl border border-white/10 hover:border-accent/50 hover:shadow-[0_15px_30px_-10px_rgba(197,179,88,0.15)] transition-all duration-500 ease-luxury"
      >
        {/* Background Image with Parallax */}
        <div 
            className="absolute inset-0 overflow-hidden transition-transform duration-300 ease-out"
            style={{
                transform: `scale(1.05) translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`
            }}
        >
            <ImageWithSkeleton
                src={getOptimizedImage(project.image, 800)}
                srcSet={generateSrcSet(project.image)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
            />
        </div>
        
        {/* Dark Overlay for Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050e17] via-[#050e17]/80 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500"></div>

        <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500 ease-luxury translate-y-8 group-hover:translate-y-0">
           
           {/* Tags */}
           <div className="flex gap-2 mb-3 transform transition-all duration-500 delay-100 opacity-80 group-hover:opacity-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-accent border border-accent/30 bg-accent/10 px-2 py-1 rounded-sm">
                {project.category}
              </span>
              {project.highlighted && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-white/20 px-2 py-1 rounded-sm flex items-center gap-1 backdrop-blur-sm">
                  <span className="material-symbols-outlined text-[10px]">star</span> Destacado
                </span>
              )}
           </div>

           {/* Title */}
           <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight group-hover:text-accent transition-colors duration-300">
             {project.title}
           </h3>
           
           {/* Separator Line */}
           <div className="h-[1px] w-12 bg-accent/50 mb-3 group-hover:w-full transition-all duration-500 ease-out"></div>
           
           {/* Description (Progressive Reveal) */}
           <div className="overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-500 ease-luxury">
               <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed mb-4">
                 {project.description}
               </p>
           </div>

           {/* CTA */}
           <div className="flex items-center gap-2 text-white/50 text-xs font-bold uppercase tracking-widest group-hover:text-accent transition-colors duration-300 pt-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
              Ver Proyecto <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
           </div>
        </div>
      </article>
    </motion.div>
  );
};

const ProjectsList: React.FC<ProjectsListProps> = ({ onProjectSelect }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
      const local = getLocalProjects();
      return local.length > 0 ? local : initialProjects;
  });
  const [loading, setLoading] = useState(true); 
  const [viewTab, setViewTab] = useState<'trayectoria' | 'actualidad' | 'todos'>('trayectoria');
  const [filterCategory, setFilterCategory] = useState('TODOS');
  const [filterRole, setFilterRole] = useState('TODOS');

  useEffect(() => {
    const savedTab = sessionStorage.getItem('projects_list_tab');
    if (savedTab === 'actualidad' || savedTab === 'trayectoria') {
      setViewTab(savedTab as any);
      sessionStorage.removeItem('projects_list_tab');
    }

    // Fetch data immediately, update if needed
    getProjects().then(data => {
        if (data && JSON.stringify(data) !== JSON.stringify(projects)) {
            setProjects(data);
        }
        setLoading(false);
    });
  }, []);

  const filteredByTab = useMemo(() => {
    if (viewTab === 'todos') return projects;
    return projects.filter(p => viewTab === 'actualidad' ? p.isActualidad : !p.isActualidad);
  }, [projects, viewTab]);

  const categories = useMemo(() => ['TODOS', ...Array.from(new Set(filteredByTab.map(p => p.category)))], [filteredByTab]);
  const roles = useMemo(() => ['TODOS', ...Array.from(new Set(filteredByTab.map(p => p.role)))], [filteredByTab]);

  const filteredProjects = useMemo(() => {
    let result = filteredByTab.filter(p => p.visible);

    if (filterCategory !== 'TODOS') {
      result = result.filter(p => p.category === filterCategory);
    }
    if (filterRole !== 'TODOS') {
      result = result.filter(p => p.role === filterRole);
    }
    
    return result.sort((a, b) => {
        if (a.highlighted && !b.highlighted) return -1;
        if (!a.highlighted && b.highlighted) return 1;
        return 0;
    });
  }, [projects, filterCategory, filterRole, viewTab]);

  return (
    <section className="min-h-screen bg-primary pt-32 pb-24 relative z-30">
      <SEO 
        title={viewTab === 'todos' ? "Portfolio Completo" : viewTab === 'actualidad' ? "Nuestra Actualidad" : "Trayectoria Histórica"} 
        description={viewTab === 'todos' ? "Explora todos los proyectos y obras de AG+ Ingenieros Asociados." : viewTab === 'actualidad' ? "Proyectos actuales en ejecución por AG+ Ingenieros Asociados." : "Portfolio histórico de participaciones destacadas en grandes obras."}
      />
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-[#0D2136] to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
            <div className="h-[2px] w-8 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
            <p className="text-accent text-xs font-bold tracking-[0.2em] uppercase text-shadow-glow">
              {viewTab === 'todos' ? "Visión Integral" : viewTab === 'actualidad' ? "Operaciones en curso" : "Portfolio Seleccionado"}
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white animate-fade-in-up delay-100">
              {viewTab === 'todos' ? "Todos los Proyectos" : viewTab === 'actualidad' ? "Nuestra Actualidad" : "Trayectoria Histórica"}
            </h1>

            <div className="flex bg-white/5 p-1 rounded-lg border border-white/10 animate-fade-in-up delay-150">
               <button 
                 onClick={() => { setViewTab('trayectoria'); setFilterCategory('TODOS'); setFilterRole('TODOS'); }}
                 className={`px-4 md:px-6 py-2 rounded-md text-[10px] md:text-xs font-bold tracking-widest transition-all ${viewTab === 'trayectoria' ? 'bg-accent text-primary' : 'text-gray-400 hover:text-white'}`}
               >
                 TRAYECTORIA
               </button>
               <button 
                 onClick={() => { setViewTab('actualidad'); setFilterCategory('TODOS'); setFilterRole('TODOS'); }}
                 className={`px-4 md:px-6 py-2 rounded-md text-[10px] md:text-xs font-bold tracking-widest transition-all ${viewTab === 'actualidad' ? 'bg-accent text-primary' : 'text-gray-400 hover:text-white'}`}
               >
                 ACTUALIDAD
               </button>
               <button 
                 onClick={() => { setViewTab('todos'); setFilterCategory('TODOS'); setFilterRole('TODOS'); }}
                 className={`px-4 md:px-6 py-2 rounded-md text-[10px] md:text-xs font-bold tracking-widest transition-all ${viewTab === 'todos' ? 'bg-accent text-primary' : 'text-gray-400 hover:text-white'}`}
               >
                 TODOS
               </button>
            </div>
          </div>
          
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 border-b border-white/10 pb-12 animate-fade-in-up delay-200">
             <div className="flex flex-col gap-4">
                <label className="text-xs uppercase text-gray-500 font-bold tracking-[0.15em] flex items-center gap-2">
                   <span className="material-symbols-outlined text-sm">category</span> Categoría
                </label>
                <div className="flex flex-wrap gap-3">
                   {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`text-xs md:text-sm px-5 py-2.5 rounded-full transition-all duration-300 font-medium tracking-wide border ${
                            filterCategory === cat 
                            ? 'bg-accent text-primary font-bold border-accent shadow-[0_0_20px_rgba(197,179,88,0.4)] scale-105' 
                            : 'bg-transparent text-gray-400 border-white/10 hover:border-accent/50 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {cat}
                      </button>
                   ))}
                </div>
             </div>

             <div className="hidden lg:block w-[1px] bg-white/10"></div>

             <div className="flex flex-col gap-4">
                <label className="text-xs uppercase text-gray-500 font-bold tracking-[0.15em] flex items-center gap-2">
                   <span className="material-symbols-outlined text-sm">engineering</span> Rol AG+
                </label>
                <div className="flex flex-wrap gap-3">
                   {roles.map(role => (
                      <button
                        key={role}
                        onClick={() => setFilterRole(role)}
                        className={`text-xs md:text-sm px-5 py-2.5 rounded-full transition-all duration-300 font-medium tracking-wide border ${
                            filterRole === role 
                            ? 'bg-white text-primary font-bold border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105' 
                            : 'bg-transparent text-gray-400 border-white/10 hover:border-white/40 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {role}
                      </button>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode='popLayout'>
                {loading ? (
                    // Skeletons
                    Array.from({ length: 6 }).map((_, i) => (
                        <motion.div
                            key={`skeleton-${i}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.1 }}
                        >
                            <ProjectCardSkeleton />
                        </motion.div>
                    ))
                ) : filteredProjects.length > 0 ? (
                    // Projects
                    filteredProjects.map((project, index) => (
                        <ProjectCard 
                            key={project.id} 
                            project={project} 
                            index={index} 
                            onClick={() => onProjectSelect(project)} 
                        />
                    ))
                ) : (
                    // Empty State
                    <motion.div 
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="col-span-full py-20 text-center"
                    >
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="material-symbols-outlined text-4xl text-gray-600">search_off</span>
                        </div>
                        <h3 className="text-xl text-white font-bold mb-2">Sin resultados</h3>
                        <p className="text-gray-400">No se encontraron proyectos con los filtros seleccionados.</p>
                        <button 
                            onClick={() => { setFilterCategory('TODOS'); setFilterRole('TODOS'); }}
                            className="mt-6 text-accent hover:text-white border-b border-accent hover:border-white transition-colors pb-0.5"
                        >
                            Limpiar filtros
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>


      </div>
    </section>
  );
};

export default ProjectsList;