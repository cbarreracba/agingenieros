import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FooterProps {
  onNavigate?: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (view: string) => {
    if (onNavigate) {
      onNavigate(view);
    }
  };

  return (
    <footer className="bg-[#050e17] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center mb-6">
              <img 
                src="/assets/images/logohead.svg" 
                alt="AG+ Ingenieros Asociados" 
                className="h-[32px] w-auto object-contain opacity-80"
              />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-8">
              Ingeniería de detalle, gerenciamiento de obras y consultoría estratégica para el desarrollo de infraestructura de alto impacto.
            </p>
            <a 
              href="https://www.linkedin.com/company/ag-ingenieros-asociados/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all duration-500 group shadow-lg"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span className="text-[10px] font-bold uppercase tracking-widest">LinkedIn</span>
              <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Navegación</h3>
            <ul className="space-y-4">
              {[
                { label: 'Inicio', view: 'home' },
                { label: 'Quiénes Somos', view: 'company' },
                { label: 'Proyectos', view: 'projects-list' }, // Changed to specific view
                { label: 'Capacidades', view: 'capabilities' },
                { label: 'Método', view: 'method' },
                { label: 'Socios', view: 'partners' },
                { label: 'Contacto', view: 'contact' }
              ].map((item, idx) => (
                <li key={idx}>
                  <motion.button 
                    whileHover={{ x: 5, color: '#C5B358' }}
                    onClick={() => handleLinkClick(item.view)} 
                    data-magnetic
                    className="text-gray-400 transition-colors text-sm text-left px-2 py-1 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-accent group-hover:w-3 transition-all duration-300"></span>
                    {item.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Contacto Directo</h3>
            <ul className="space-y-4 font-mono text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-accent/50 text-base">call</span>
                +54 11 3235-3357
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-accent/50 text-base">mail</span>
                info@agmas.com.ar
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-accent/50 text-base">calendar_month</span>
                Lun - Vie / 09:00 - 18:00
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Sede Central</h3>
            <ul className="space-y-4 font-mono text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-accent/50 text-base mt-0.5" aria-hidden="true">location_on</span>
                <span>
                  Av. Alicia Moreau<br />de Justo 1200, Piso 4<br />C1107 CABA, Argentina
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs text-center font-mono">
            © 2024 AG+ Ingenieros Asociados. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-4">
            <a href="http://agencia360.com.ar/" target="_blank" rel="noopener noreferrer" className="text-gray-700 text-[10px] font-mono hover:text-accent transition-colors">
                Hecho en Córdoba por Agencia 360
            </a>
            {/* Hidden Admin Access for Testing */}
            <button 
                onClick={() => handleLinkClick('admin')}
                className="text-gray-800 hover:text-red-500 transition-colors opacity-50 hover:opacity-100"
                title="Acceso Admin"
            >
                <span className="material-symbols-outlined text-[14px]">lock</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;