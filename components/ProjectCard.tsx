import React, { useRef, forwardRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';
import { Project, getOptimizedImage, generateSrcSet } from './projectData';
import ImageWithSkeleton from './ImageWithSkeleton';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
  onProjectSelect?: (project: Project) => void;
}

const ProjectCard = forwardRef<HTMLAnchorElement, ProjectCardProps>(({ project, index, isVisible, onProjectSelect }, ref) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const magneticEffect = useMagnetic(0.2);

  // Motion values for tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Faster springs for snappier feedback
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // Transformation values for the tilt (rotaciones y traslación)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);
  
  // Parallax effects for layers inside the card - slightly more intensity
  const innerX = useTransform(mouseXSpring, [-0.5, 0.5], ["15px", "-15px"]);
  const innerY = useTransform(mouseXSpring, [-0.5, 0.5], ["15px", "-15px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!magneticEffect.ref.current) return;
    const rect = magneticEffect.ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Normalize to -0.5 to 0.5
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover="hover"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.33, 1, 0.68, 1] as any }}
      className="block group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 cursor-pointer bg-[#050e17] shadow-2xl"
    >
      {/* Background Glow on Hover - Static but fades in */}
      <motion.div 
        variants={{
          hover: { opacity: 1 }
        }}
        initial={{ opacity: 0 }}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, rgba(197,179,88,0.12) 0%, transparent 70%)"
        }}
      />

      {/* Image Layer - Subtle Scale instead of motion parallax */}
      <motion.div 
        className="absolute inset-0 overflow-hidden rounded-xl"
        variants={{
          hover: { scale: 1.05 }
        }}
        initial={{ scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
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
        variants={{
          hover: { opacity: 0.98 }
        }}
        initial={{ opacity: 0.85 }}
        className="absolute inset-0 bg-gradient-to-t from-[#050e17] via-[#050e17]/80 to-transparent rounded-xl z-5"
      ></motion.div>

      {/* Status Badge */}
      {project.status === 'En ejecución' && (
        <div className="absolute top-6 right-6 z-20">
          <span className="text-[12px] font-black tracking-[0.2em] text-accent bg-[#050e17]/80 backdrop-blur-md border border-accent/30 px-3 py-1.5 rounded-full uppercase shadow-lg">
            EN EJECUCIÓN
          </span>
        </div>
      )}
      
      {/* Content Layer - No 3D translation */}
      <div className="absolute inset-0 p-10 flex flex-col justify-end z-10">
          
          {/* Category Tag */}
          <div className="overflow-hidden mb-4">
            <motion.div 
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-[1px] bg-accent"></div>
              <span className="text-accent text-[12px] uppercase tracking-[0.3em] font-bold">{project.category}</span>
            </motion.div>
          </div>

          {/* Title */}
          <div className="overflow-hidden mb-6">
            <motion.h3 
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              variants={{
                hover: { color: "#C5B358" }
              }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-white text-2xl font-bold tracking-tight leading-tight transition-colors duration-400"
            >
              {project.title}
            </motion.h3>
          </div>

          {/* Separator Line */}
          <motion.div 
            variants={{
              hover: { width: "100%", backgroundColor: "rgba(197, 179, 88, 0.8)" }
            }}
            initial={{ width: "48px", backgroundColor: "rgba(197, 179, 88, 0.5)" }}
            className="h-[1px] mb-3 origin-left"
          ></motion.div>

          {/* Description - Progressive Reveal */}
          <motion.div 
            variants={{
              hover: { height: "auto", opacity: 1, marginTop: "8px" }
            }}
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4">
                {project.description}
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div 
            variants={{
              hover: { opacity: 1, y: 0, color: "#C5B358" }
            }}
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2 text-white/50 text-xs font-bold uppercase tracking-widest pt-2"
          >
              <span>Ver Proyecto</span>
              <motion.span aria-hidden="true" 
                variants={{
                  hover: { x: 6 }
                }}
                className="material-symbols-outlined text-sm"
              >arrow_forward</motion.span>
          </motion.div>
      </div>
    </motion.a>
  );
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;
