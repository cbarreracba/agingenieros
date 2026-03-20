import React, { useState, useRef } from 'react';
import { Project, getOptimizedImage, generateSrcSet } from './projectData';
import ImageWithSkeleton from './ImageWithSkeleton';

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
  onProjectSelect?: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, isVisible, onProjectSelect }) => {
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
    <div
      ref={cardRef}
      onClick={() => onProjectSelect && onProjectSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative h-[480px] rounded-xl overflow-hidden border border-white/10 cursor-pointer bg-surface-dark transition-all duration-700 ease-luxury
        hover:border-accent/60 hover:shadow-[0_20px_40px_-10px_rgba(197,179,88,0.2)] hover:-translate-y-2
        ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-24 scale-95'}
      `}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Image Layer - Parallax on Hover */}
      <div 
        className="absolute inset-0 overflow-hidden rounded-xl transition-transform duration-300 ease-out"
        style={{
            transform: `scale(1.05) translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`
        }}
      >
          <ImageWithSkeleton
            alt={project.title}
            className="w-full h-full object-cover"
            src={getOptimizedImage(project.image, 800)}
            srcSet={generateSrcSet(project.image)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
      </div>

      {/* Gradient Layer - Permanent for readability (Enhanced opacity at bottom) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050e17] via-[#050e17]/80 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95 rounded-xl"></div>
      
      {/* Content Layer - Progressive Reveal */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500 ease-luxury translate-y-8 group-hover:translate-y-0">
          
          {/* Category Tag */}
          <div className="mb-4 transform transition-all duration-500 delay-100 opacity-80 group-hover:opacity-100">
              <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-wider text-accent border border-accent/30 bg-accent/10 rounded-full backdrop-blur-sm shadow-sm">
                {project.category}
              </span>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-accent transition-colors duration-300 drop-shadow-sm">
            {project.title}
          </h3>

          {/* Separator Line */}
          <div className="h-[1px] w-12 bg-accent/50 mb-3 group-hover:w-full transition-all duration-500 ease-out"></div>

          {/* Description - Progressive Reveal */}
          <div className="overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-500 ease-luxury">
            <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4 transition-colors duration-300">
                {project.description}
            </p>
          </div>

          {/* CTA - Subtle activation */}
          <div className="flex items-center gap-2 text-white/50 text-xs font-bold uppercase tracking-widest group-hover:text-accent transition-colors duration-300 pt-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
              <span>Ver Proyecto</span>
              <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
          </div>
      </div>
    </div>
  );
};

export default ProjectCard;
