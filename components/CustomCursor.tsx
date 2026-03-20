import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      // Main dot (instant)
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      // Follower circle (delayed effect via CSS transition)
      if (followerRef.current) {
         followerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Detect interactive elements
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' || 
        target.tagName === 'SELECT'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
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
      {/* Small precision dot */}
      <div 
        ref={cursorRef}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] -ml-1 -mt-1 transition-all duration-200 ease-out ${
          isHovering ? 'bg-transparent border border-accent scale-[2]' : 'bg-accent border-transparent scale-100'
        }`}
      />
      
      {/* Larger following circle */}
      <div 
        ref={followerRef}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9998] -ml-4 -mt-4 transition-all duration-300 ease-out will-change-transform flex items-center justify-center ${
          isHovering 
            ? 'scale-[2.5] bg-white/10 border border-white/30 backdrop-blur-sm mix-blend-difference' 
            : 'scale-100 bg-transparent border border-accent/50 mix-blend-normal'
        }`}
      />
    </>
  );
};

export default CustomCursor;