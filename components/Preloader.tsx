import React, { useState, useEffect } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [loadingText, setLoadingText] = useState('Inicializando sistema...');

  const texts = [
    'Verificando protocolos técnicos...',
    'Cargando base de datos de ingeniería...',
    'Sincronizando modelos 3D...',
    'Estructurando entorno de gestión...',
    'Sistema AGMAS listo.'
  ];

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 800);
        }, 500);
      } else {
        setProgress(currentProgress);
        // Change text based on progress
        const textIdx = Math.floor((currentProgress / 100) * texts.length);
        if (texts[textIdx]) setLoadingText(texts[textIdx]);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050e17] transition-all duration-700 ease-luxury ${isExiting ? 'opacity-0 scale-105' : 'opacity-100'}`}>
      {/* HUD Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(rgba(197,179,88,0.2) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}></div>
      </div>

      <div className="relative flex flex-col items-center">
        {/* Logo Animation */}
        <div className="mb-12 relative">
          <div className="text-6xl md:text-8xl font-black text-white tracking-tighter flex items-center gap-2">
            AG <span className="text-accent animate-pulse">+</span>
          </div>
          <div className="absolute -inset-4 border border-accent/20 rounded-full animate-spin-slow"></div>
        </div>

        {/* Progress Bar Container */}
        <div className="w-64 md:w-80 space-y-4">
          <div className="flex justify-between items-end mb-1">
            <span className="text-accent font-mono text-[10px] uppercase tracking-[0.3em] animate-pulse">
               {loadingText}
            </span>
            <span className="text-white font-mono text-xs">{Math.round(progress)}%</span>
          </div>
          
          <div className="relative h-[2px] w-full bg-white/5 overflow-hidden rounded-full">
            <div 
              className="absolute left-0 top-0 h-full bg-accent shadow-[0_0_15px_rgba(197,179,88,0.8)] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between pt-2">
            <div className="flex gap-1">
               {[...Array(4)].map((_, i) => (
                 <div key={i} className={`w-1 h-3 rounded-full ${progress > (i+1)*20 ? 'bg-accent/40' : 'bg-white/5'}`}></div>
               ))}
            </div>
            <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Protocolo_Carga_v2.0</span>
          </div>
        </div>
      </div>

      {/* Decorative Corner HUD Elements */}
      <div className="absolute top-10 left-10 border-l border-t border-white/10 w-20 h-20"></div>
      <div className="absolute bottom-10 right-10 border-r border-b border-white/10 w-20 h-20"></div>
    </div>
  );
};

export default Preloader;
