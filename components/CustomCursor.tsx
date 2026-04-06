import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  const [isHovering, setIsHovering] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'action' | 'text'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('button, a, [data-magnetic], input, textarea, .cursor-pointer');
      
      if (interactive) {
        setIsHovering(true);
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
          setHoverType('text');
        } else {
          setHoverType('action');
        }
      } else {
        setIsHovering(false);
        setHoverType('default');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Main Dot */}
      <motion.div 
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
      
      {/* Following Circle HUD */}
      <motion.div 
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoverType === 'action' ? 2.5 : hoverType === 'text' ? 0.5 : 1,
          borderWidth: isHovering ? "1px" : "1.5px",
          borderColor: isHovering ? "rgba(197,179,88,1)" : "rgba(197,179,88,0.4)",
        }}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-accent/40 pointer-events-none z-[9998] flex items-center justify-center"
      >
        {/* HUD Corners effect */}
        {isHovering && hoverType === 'action' && (
          <motion.div 
            initial={{ rotate: 0 }}
            animate={{ rotate: 90 }}
            className="absolute inset-0 border-t-2 border-l-2 border-accent w-3 h-3 -top-1 -left-1 rounded-tl-sm"
          />
        )}
      </motion.div>

      {/* Lagging light aura */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl pointer-events-none z-[1]"
      />
    </>
  );
};

export default CustomCursor;