import React, { useEffect, useState, useRef } from 'react';
import { Project, getOptimizedImage, generateSrcSet } from './projectData';
import SEO from './SEO';
import ImageWithSkeleton from './ImageWithSkeleton';
import FsLightbox from 'fslightbox-react';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onNavigate: (view: string) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, onNavigate }) => {
  const [lightboxToggler, setLightboxToggler] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  
  // State for Ficha Técnica animation
  const [specsVisible, setSpecsVisible] = useState(false);
  const specsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxToggler(!lightboxToggler);
  };

  // Observer for Ficha Técnica
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSpecsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 } // Trigger when 20% visible
    );

    if (specsRef.current) {
      observer.observe(specsRef.current);
    }

    return () => {
      if (specsRef.current) observer.unobserve(specsRef.current);
    };
  }, []);

  return (
    <article className="min-h-screen bg-primary relative z-40 animate-fade-in">
      <SEO 
        title={project.title}
        description={project.description}
        image={project.image}
        url={`https://agingenieros.com.ar/proyecto/${project.slug}`}
        type="article"
      />
      <FsLightbox
        toggler={lightboxToggler}
        sources={project.gallery.map(img => getOptimizedImage(img.url, 1600))}
        sourceIndex={lightboxIndex}
        types={project.gallery.map(() => 'image')}
        customAttributes={project.gallery.map(img => ({
          'data-caption': img.caption || ''
        }))}
      />
      {/* Navigation Override for Detail View */}
      <div className="fixed top-0 left-0 right-0 z-50 h-24 flex items-center px-6 pointer-events-none gradient-to-b from-black/80 to-transparent">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center pointer-events-auto">
          <button 
            onClick={onBack}
            className="group flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-white hover:bg-accent hover:text-primary hover:border-accent transition-all duration-500 ease-luxury shadow-2xl"
          >
            <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform duration-300">arrow_back</span>
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Volver</span>
          </button>
        </div>
      </div>

      {/* 1. LUXURY HERO (No Background Image) */}
      <section className="relative h-[70vh] w-full overflow-hidden flex items-end">
        {/* Background Gradient/Pattern */}
        <div className="absolute inset-0 z-0 select-none bg-primary">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#C5B358 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-20"></div>
            <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-accent/5 rounded-full blur-[100px] -mr-[10vw] -mt-[10vw]"></div>
        </div>

        <div className="relative z-30 max-w-7xl mx-auto px-6 w-full pb-20 md:pb-24">
          <div className="max-w-6xl">
            <div className="flex flex-wrap items-center gap-4 mb-8 animate-fade-in-up stagger-1 opacity-0">
               <div className="h-[2px] w-12 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
               <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">
                 {project.category}
               </span>
               <span className="px-4 py-1.5 text-[10px] font-bold tracking-wider text-white border border-white/20 rounded-full uppercase backdrop-blur-md bg-white/5">
                 {project.role}
               </span>
               {project.status === 'En curso' && (
                  <span className="flex items-center gap-2 px-4 py-1.5 text-[10px] font-bold tracking-wider text-green-400 bg-green-900/20 border border-green-500/30 rounded-full uppercase backdrop-blur-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    En curso
                  </span>
               )}
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[0.9] tracking-tight animate-fade-in-up stagger-2 opacity-0 text-shadow-sm">
              {project.title}
            </h1>
            
            <p className="text-xl md:text-3xl text-gray-200 font-light max-w-3xl border-l-4 border-accent/80 pl-8 animate-fade-in-up stagger-3 opacity-0">
              {project.subtitle || "Gestión profesional en un proyecto de alta complejidad técnica."}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-30 -mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-24">
            
            {/* 2. RESUMEN EJECUTIVO */}
            <section className="animate-fade-in-up stagger-4 opacity-0">
              <h2 className="text-xs font-bold text-accent uppercase tracking-[0.2em] mb-8 flex items-center gap-4">
                <span className="w-12 h-[1px] bg-accent"></span>
                Visión General
              </h2>
              <div className="prose prose-xl prose-invert max-w-none">
                <div 
                  className="text-gray-300 font-light leading-relaxed text-justify first-letter:text-5xl first-letter:font-bold first-letter:text-white first-letter:mr-3 first-letter:float-left"
                  dangerouslySetInnerHTML={{ __html: project.fullDescription }}
                />
              </div>
            </section>

            {/* 4. DESAFÍO Y ENFOQUE (Cards) */}
            {(project.challenge || project.approach) && (
              <section className={`grid grid-cols-1 ${project.challenge && project.approach ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-8 animate-fade-in-up stagger-5 opacity-0`}>
                {project.challenge && (
                   <div className="bg-surface-dark/50 border border-white/5 p-10 rounded-2xl hover:border-accent/30 transition-all duration-500 group hover:-translate-y-2 hover:bg-surface-dark/80">
                     <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 text-white group-hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined text-3xl">psychology_alt</span>
                     </div>
                     <h3 className="text-xl font-bold text-white mb-4">El Desafío</h3>
                     <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
                       {project.challenge}
                     </p>
                   </div>
                )}
                {project.approach && (
                   <div className="bg-surface-dark/50 border border-white/5 p-10 rounded-2xl hover:border-accent/30 transition-all duration-500 relative overflow-hidden group hover:-translate-y-2 hover:bg-surface-dark/80">
                     <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/15 transition-all duration-700"></div>
                     <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-3xl">engineering</span>
                     </div>
                     <h3 className="text-xl font-bold text-white mb-4">Enfoque AG+</h3>
                     <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
                       {project.approach}
                     </p>
                   </div>
                )}
              </section>
            )}

            {/* 5. GALERÍA (MASONRY LAYOUT) */}
            <section className="animate-fade-in-up stagger-5 opacity-0">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-xs font-bold text-accent uppercase tracking-[0.2em] flex items-center gap-4">
                  <span className="w-12 h-[1px] bg-accent"></span>
                  Galería de Proyecto
                </h2>
                <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest hidden md:block">
                    {project.gallery.length} IMÁGENES
                </div>
              </div>
              
              {/* Masonry Grid Simulation using Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {project.gallery.map((img, idx) => {
                   // Calculate grid spans to create masonry feel
                   // First item spans 2 cols if possible, others 1
                   const isLarge = idx === 0; 
                   const isTall = idx === 2; // Arbitrary 3rd element variation for rhythm

                   return (
                     <div 
                        key={idx} 
                        onClick={() => openLightbox(idx)}
                        className={`
                           relative group overflow-hidden rounded-xl border border-white/5 bg-surface-dark cursor-zoom-in animate-fade-in-up
                           ${isLarge ? 'md:col-span-2 aspect-[21/9]' : 'md:col-span-1'}
                           ${isTall && !isLarge ? 'row-span-2 aspect-[3/4]' : 'aspect-video'}
                        `}
                        style={{ animationDelay: `${idx * 150}ms` }}
                     >
                        {/* Image with slow cinematic zoom */}
                        <ImageWithSkeleton
                          src={getOptimizedImage(img.url, 800)} 
                          srcSet={generateSrcSet(img.url)}
                          sizes={isLarge ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                          alt={img.caption || `Galería ${project.title} ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105 will-change-transform"
                        />
                        
                        {/* Elegant Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                            {img.caption && (
                              <p className="text-white text-xs font-medium mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                                {img.caption}
                              </p>
                            )}
                            <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="inline-flex items-center gap-2 text-white text-[10px] font-bold uppercase tracking-widest border border-white/30 rounded-full px-4 py-2 backdrop-blur-md hover:bg-white hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-sm">zoom_in</span>
                                    Ampliar
                                </span>
                            </div>
                        </div>
                     </div>
                   );
                 })}

                 {/* Confidential Placeholder */}
                 {(project.confidential || project.gallery.length === 1) && (
                    <div className="md:col-span-1 relative aspect-video bg-surface-dark/40 border border-white/5 rounded-xl flex flex-col items-center justify-center p-6 text-center group hover:border-accent/30 hover:bg-surface-dark/60 transition-all duration-500 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                       <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 shadow-xl ${
                           project.confidential 
                           ? 'bg-red-500/10 text-red-400 group-hover:bg-red-500/20' 
                           : 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-primary'
                       }`}>
                          <span className="material-symbols-outlined text-xl">
                            {project.confidential ? 'lock' : 'add_photo_alternate'}
                          </span>
                       </div>
                       
                       <h4 className="text-white font-bold mb-1 text-sm tracking-wide">
                           {project.confidential ? 'Material Confidencial' : 'Galería Extendida'}
                       </h4>
                       
                       <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest leading-relaxed group-hover:text-gray-400 transition-colors">
                            {project.confidential 
                              ? 'Imágenes adicionales bajo NDA.' 
                              : 'Solicitar más imágenes.'}
                       </p>
                    </div>
                 )}
              </div>
            </section>
            
            {/* 6. APORTE AG+ (Conditional) */}
            {project.approach && (
              <section className="bg-gradient-to-br from-[#0c1e30] to-[#050e17] border border-white/5 rounded-2xl p-10 md:p-14 relative overflow-hidden animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                 <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                 <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Aporte de valor AG+</h3>
                 <ul className="space-y-6 relative z-10">
                   {project.specs.services.map((service, idx) => (
                     <li key={idx} className="flex items-start gap-5 group">
                       <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                          <span className="material-symbols-outlined text-accent text-sm group-hover:text-primary transition-colors">check</span>
                       </span>
                       <span className="text-gray-300 text-lg group-hover:text-white transition-colors font-light">{service}</span>
                     </li>
                   ))}
                   <li className="flex items-start gap-5 group">
                       <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                          <span className="material-symbols-outlined text-accent text-sm group-hover:text-primary transition-colors">check</span>
                       </span>
                       <span className="text-gray-300 text-lg group-hover:text-white transition-colors font-light">Control de desvíos y gestión de riesgos</span>
                   </li>
                 </ul>
              </section>
            )}

          </div>

          {/* Sidebar Column (Ficha Técnica Sticky with Animation) */}
          <div className="lg:col-span-4 relative h-full">
            <div 
              ref={specsRef}
              className={`sticky top-28 space-y-8 transition-all duration-1000 ease-luxury ${
                specsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'
              }`}
            >
                <div className="bg-[#050e17]/60 backdrop-blur-xl border border-white/10 rounded-xl p-8 shadow-2xl hover:border-white/20 transition-colors duration-500">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/10">
                    <span className="material-symbols-outlined text-accent text-xl">description</span>
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest">Ficha Técnica</h3>
                </div>
                
                <dl className="space-y-8 text-sm font-mono">
                    <div className={`transition-all duration-700 delay-100 ${specsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                      <dt className="text-gray-500 uppercase text-[10px] tracking-wider mb-2">Cliente</dt>
                      <dd className="text-white text-base font-medium border-l-2 border-white/10 pl-4 py-1">
                          {project.confidential ? 'Confidencial' : (project.specs.client || 'Privado')}
                      </dd>
                    </div>
                    
                    <div className={`transition-all duration-700 delay-200 ${specsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                      <dt className="text-gray-500 uppercase text-[10px] tracking-wider mb-2">Ubicación</dt>
                      <dd className="text-white text-base font-medium border-l-2 border-white/10 pl-4 py-1">{project.specs.location}</dd>
                    </div>

                    <div className={`transition-all duration-700 delay-300 ${specsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                      <dt className="text-gray-500 uppercase text-[10px] tracking-wider mb-2">Año</dt>
                      <dd className="text-white text-base font-medium border-l-2 border-white/10 pl-4 py-1">{project.specs.year}</dd>
                    </div>

                    <div className={`transition-all duration-700 delay-400 ${specsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                      <dt className="text-gray-500 uppercase text-[10px] tracking-wider mb-2">Superficie</dt>
                      <dd className="text-white text-base font-medium border-l-2 border-white/10 pl-4 py-1">{project.specs.surface || 'N/A'}</dd>
                    </div>

                    {/* Rol with Tooltip */}
                    <div className={`relative group/tooltip transition-all duration-700 delay-500 ${specsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                      <dt className="text-accent uppercase text-[10px] tracking-wider mb-2 flex items-center gap-2 cursor-help w-fit">
                          {project.approach ? 'Rol AG+' : 'Rol'}
                          <span className="material-symbols-outlined text-[14px] opacity-70 group-hover/tooltip:opacity-100">info</span>
                      </dt>
                      <dd className="text-white text-base font-bold border-l-2 border-accent pl-4 py-1">{project.role}</dd>
                      
                      {/* Styled Tooltip */}
                      <div className="absolute right-0 bottom-full mb-3 w-64 p-5 bg-[#0a1929] border border-accent/40 rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.5)] opacity-0 translate-y-4 group-hover/tooltip:opacity-100 group-hover/tooltip:translate-y-0 transition-all duration-300 pointer-events-none z-50">
                          <p className="text-xs text-gray-300 normal-case font-sans leading-relaxed">
                          <strong className="text-accent block mb-2 uppercase tracking-wider text-[10px]">Definición del Servicio:</strong>
                          Gerenciamiento integral, Dirección de Obra, Consultoría técnica y Ejecución. Adaptamos el rol según la complejidad y necesidades específicas del proyecto.
                          </p>
                          {/* CSS Arrow */}
                          <div className="absolute right-10 -bottom-[6px] w-3 h-3 bg-[#0a1929] border-b border-r border-accent/40 transform rotate-45"></div>
                      </div>
                    </div>
                </dl>

                {project.confidential && (
                    <div className={`mt-10 pt-6 border-t border-white/10 bg-white/[0.02] -mx-8 -mb-8 p-6 rounded-b-xl flex items-start gap-3 transition-all duration-700 delay-700 ${specsVisible ? 'opacity-100' : 'opacity-0'}`}>
                      <span className="material-symbols-outlined text-white/30 text-lg mt-0.5">verified_user</span>
                      <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-wide">
                          Información sensible omitida por acuerdos de confidencialidad (NDA).
                      </p>
                    </div>
                )}
                </div>
            </div>
          </div>
        </div>

        {/* 7. CTA FINAL */}
        <section className="mt-20 md:mt-32 border-t border-white/5 pt-20">
          <div className="bg-gradient-to-br from-[#0D2136] to-primary border border-white/10 rounded-2xl p-10 md:p-20 text-center relative overflow-hidden group">
             {/* Decorative Elements */}
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-accent/10 transition-all duration-1000"></div>
             <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] -ml-20 -mb-20"></div>
             
             <div className="relative z-10">
                <span className="material-symbols-outlined text-5xl text-white/20 mb-6 group-hover:text-accent transition-colors duration-500">handshake</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">¿Proyectos de alta complejidad?</h2>
                <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg font-light leading-relaxed">
                  Podemos acompañarte desde la gestión, la dirección técnica o la consultoría, aplicando nuestro método probado para asegurar resultados predecibles.
                </p>
                
                <button 
                    onClick={() => onNavigate('contact')}
                    className="group inline-flex items-center gap-4 px-10 py-5 rounded bg-accent text-primary font-bold tracking-[0.15em] hover:bg-white transition-all duration-500 ease-luxury shadow-[0_0_30px_rgba(197,179,88,0.3)] hover:shadow-[0_0_50px_rgba(197,179,88,0.5)] transform hover:-translate-y-1"
                >
                    COORDINAR REUNIÓN
                    <span className="material-symbols-outlined text-xl group-hover:translate-x-2 transition-transform duration-500 ease-luxury">arrow_forward</span>
                </button>
                
                <p className="mt-10 text-[10px] text-gray-600 uppercase tracking-widest opacity-60">
                  Respetamos estrictamente la confidencialidad técnica y comercial.
                </p>
             </div>
          </div>
        </section>

      </div>
    </article>
  );
};

export default ProjectDetail;