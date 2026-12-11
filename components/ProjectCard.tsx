import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Project, getOptimizedImage, generateSrcSet } from './projectData';
import ImageWithSkeleton from './ImageWithSkeleton';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
  onProjectSelect?: (project: Project) => void;
}

const ProjectCard = forwardRef<HTMLAnchorElement, ProjectCardProps>(({ project, index, onProjectSelect }, ref) => {
  return (
    <motion.a
      ref={ref}
      href={getHrefForView('project', project.slug)}
      onClick={(e) => {
        if (onProjectSelect && isPlainLeftClick(e)) {
          e.preventDefault();
          onProjectSelect(project);
        }
      }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover="hover"
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2), ease: [0.33, 1, 0.68, 1] as any }}
      className="block group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 cursor-pointer bg-[#050e17] shadow-2xl"
    >
      {/* Background Glow on Hover */}
      <motion.div
        variants={{ hover: { opacity: 1 } }}
        initial={{ opacity: 0 }}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(197,179,88,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Image Layer */}
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-xl"
        variants={{ hover: { scale: 1.05 } }}
        initial={{ scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <ImageWithSkeleton
          alt={project.title}
          className="w-full h-full object-cover"
          src={getOptimizedImage(project.image, 800)}
          srcSet={generateSrcSet(project.image)}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </motion.div>

      {/* Gradient Layer */}
      <motion.div
        variants={{ hover: { opacity: 0.96 } }}
        initial={{ opacity: 0.88 }}
        className="absolute inset-0 bg-gradient-to-t from-[#050e17] via-[#050e17]/75 to-transparent rounded-xl z-[5]"
      />

      {/* Status Badge */}
      {project.status === 'En ejecución' && (
        <div className="absolute top-6 right-6 z-20">
          <span className="text-[12px] font-black tracking-[0.2em] text-accent bg-[#050e17]/80 backdrop-blur-md border border-accent/30 px-3 py-1.5 rounded-full uppercase shadow-lg">
            EN EJECUCIÓN
          </span>
        </div>
      )}

      {/* Content Layer */}
      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end z-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-[1px] bg-accent"></div>
          <span className="text-accent text-[12px] uppercase tracking-[0.3em] font-bold">{project.category}</span>
        </div>

        <h3 className="text-white text-2xl font-bold tracking-tight leading-tight mb-4 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>

        <motion.div
          variants={{
            hover: { width: '100%', backgroundColor: 'rgba(197, 179, 88, 0.8)' },
          }}
          initial={{ width: '48px', backgroundColor: 'rgba(197, 179, 88, 0.5)' }}
          className="h-[1px] mb-3 origin-left"
        />

        <p className="text-gray-300 text-sm leading-relaxed line-clamp-2 mb-3">
          {project.description}
        </p>

        <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest group-hover:text-accent transition-colors duration-300 pt-1">
          <span>Ver Proyecto</span>
          <span aria-hidden="true" className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1.5">
            arrow_forward
          </span>
        </div>
      </div>
    </motion.a>
  );
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;
