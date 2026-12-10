import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { useMagnetic } from '../hooks/useMagnetic';

interface HeroProps {
  onNavigate?: (view: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { scrollY } = useScroll();
  
  // Mouse position for background glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 50, stiffness: 300 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 300 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Parallax transforms
  const y1 = useTransform(scrollY, [0, 1000], [0, 500]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y3 = useTransform(scrollY, [0, 1000], [0, 150]);

  const maskVariants = {
    hidden: { y: "110%" },
    visible: { 
      y: "0%", 
      transition: { duration: 0.9, ease: [0.33, 1, 0.68, 1] as any } 
    }
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: { 
      scaleX: 1, 
      transition: { duration: 1.5, delay: 1.2, ease: [0.22, 1, 0.36, 1] as any } 
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden bg-[#050e17]">
      
      {/* --- PARALLAX LAYERS --- */}

      {/* Layer 1: Deep Background */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0 will-change-transform pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1929] via-[#06101a] to-[#020406]"></div>
          <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}>
          </div>
      </motion.div>

      {/* Layer 2: Reactive Dynamic Lights */}
      <motion.div style={{ y: y2 }} className="absolute inset-0 z-0 pointer-events-none">
          <motion.div 
            style={{ 
              x: springX, 
              y: springY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="absolute top-0 left-0 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px] mix-blend-screen"
          />
          <div className="absolute inset-0 opacity-20 mix-blend-screen"
            style={{ background: 'radial-gradient(800px 600px at 15% 90%, rgba(197,179,88,0.08), transparent 50%)' }}></div>
      </motion.div>

      {/* Layer 3: Grid */}
      <motion.div style={{ y: y3 }} className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.01]" 
              style={{ 
                backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.8) 1px, transparent 1px)", 
                backgroundSize: "80px 80px"
              }}>
          </div>
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full py-8 md:py-12 lg:py-16">
        <motion.div 
          className="flex flex-col max-w-5xl"
          initial="hidden"
          animate="visible"
        >
          
          {/* Tagline - First in sequence (0.2s) */}
          <div className="overflow-hidden mb-6">
            <motion.div 
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 0.2 } as any}
              className="flex items-center gap-3"
            >
              <div className="h-[2px] w-12 bg-accent shadow-[0_0_10px_rgba(197,179,88,0.5)]"></div>
              <p className="text-accent text-xs md:text-sm font-bold tracking-[0.25em] uppercase text-shadow-glow">
                Ingeniería • Construcción • Gerenciamiento
              </p>
            </motion.div>
          </div>

          {/* H1 Title - Second in sequence (0.4s and 0.5s) */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-8 tracking-tight max-w-4xl uppercase">
            <div className="overflow-hidden">
              <motion.div 
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 0.4 } as any}
              >
                Gestión profesional en obras y proyectos
              </motion.div>
            </div>
            <div className="relative inline-block h-[3px] w-24 bg-accent mt-4">
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 1.4, ease: [0.22, 1, 0.36, 1] } as any}
                className="absolute inset-0 bg-accent shadow-[0_0_20px_rgba(197,179,88,0.6)] origin-left"
              ></motion.span>
            </div>
          </h1>

          {/* Description - Third in sequence (0.7s) */}
          <div className="overflow-hidden mb-12">
              <motion.p 
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1], delay: 0.7 } as any}
                className="text-gray-300 text-base md:text-xl font-light leading-relaxed max-w-4xl border-l-[3px] border-accent/40 pl-8"
              >
                Respaldamos cada decisión con más de 30 años de experiencia en obras de gran escala. Aportamos estructura, método y trazabilidad técnica para asegurar la excelencia en proyectos de alta complejidad.
              </motion.p>
          </div>

          {/* Interactive Marquee (Mobile) / Static Grid (Desktop) - Fourth in sequence (1.0s) */}
          <div className="overflow-hidden mb-12 relative px-2">
            <motion.div
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 1.0 } as any}
            >
              {/* DESKTOP: Static Grid */}
              <div className="hidden md:flex flex-wrap gap-4">
                {[
                  { icon: 'engineering', text: 'Gerenciamiento de obras' },
                  { icon: 'tips_and_updates', text: 'Consultoría de ingeniería' },
                  { icon: 'architecture', text: 'Dirección técnica' },
                  { icon: 'verified', text: 'Auditoría' },
                  { icon: 'payments', text: 'Gestión económica' },
                ].map((item, idx) => (
                  <div
                    key={`desktop-${idx}`}
                    className="group glass-chip px-5 py-2.5 rounded-full flex items-center gap-3 border border-white/10 hover:border-accent/40 hover:bg-white/5 transition-all duration-300"
                  >
                    <span className="material-symbols-outlined text-accent text-xl">
                      {item.icon}
                    </span>
                    <span className="text-[0.6rem] font-bold tracking-widest text-white/70 group-hover:text-white whitespace-nowrap uppercase">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* MOBILE: Marquee Loop */}
              <div className="flex md:hidden gap-4 overflow-hidden py-2 marquee-container relative">
                <motion.div 
                  className="flex gap-4 flex-nowrap"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ 
                    duration: 20, 
                    ease: "linear", 
                    repeat: Infinity 
                  }}
                >
                  {[...Array(2)].map((_, i) => (
                    <React.Fragment key={i}>
                      {[
                        { icon: 'engineering', text: 'Gerenciamiento de obras' },
                        { icon: 'tips_and_updates', text: 'Consultoría de ingeniería' },
                        { icon: 'architecture', text: 'Dirección técnica' },
                        { icon: 'verified', text: 'Auditoría' },
                        { icon: 'payments', text: 'Gestión económica' },
                      ].map((item, idx) => (
                        <div
                          key={`mobile-${i}-${idx}`}
                          className="group glass-chip px-4 py-2 rounded-full flex items-center gap-3 flex-shrink-0 border border-white/10 bg-white/5 transition-all"
                        >
                          <span className="material-symbols-outlined text-accent text-lg">
                            {item.icon}
                          </span>
                          <span className="text-[10px] font-bold tracking-widest text-white/90 whitespace-nowrap uppercase">
                            {item.text}
                          </span>
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </motion.div>
                {/* Mobile Gradients */}
                <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#050e17] to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#050e17] to-transparent z-10 pointer-events-none"></div>
              </div>
            </motion.div>
          </div>

          {/* Buttons - Final in sequence (1.3s) - Magnetic Trail Removed */}
          <div className="overflow-hidden">
            <motion.div 
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 1.3 } as any}
              className="flex flex-col sm:flex-row gap-6 w-full"
            >
              <div className="relative w-full sm:w-auto">
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const element = document.getElementById('contacto');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    } else if (onNavigate) {
                      onNavigate('contact');
                    }
                  }} 
                  className="h-14 w-full flex items-center justify-center px-10 rounded bg-accent text-primary font-bold text-sm tracking-[0.2em] transition-shadow shadow-[0_0_30px_rgba(197,179,88,0.2)] hover:shadow-[0_0_60px_rgba(197,179,88,0.6)] uppercase group"
                >
                  Consultar un proyecto
                </motion.button>
              </div>

              {onNavigate && (
                <div className="relative w-full sm:w-auto">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onNavigate('projects-list')} 
                    className="h-14 w-full flex items-center justify-center px-10 rounded border-2 border-white/10 text-white font-bold text-sm tracking-[0.2em] transition-all gap-4 uppercase hover:bg-white hover:text-primary hover:border-white"
                  >
                    <span>Ver Portafolio</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </motion.button>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2.5, duration: 1 }}
        whileHover={{ opacity: 1 }}
        className="absolute bottom-10 left-0 right-0 flex justify-center z-20 animate-bounce-slow"
      >
        <span className="material-symbols-outlined text-accent text-4xl">keyboard_arrow_down</span>
      </motion.div>
    </section>
  );
};

export default Hero;