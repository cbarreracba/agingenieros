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
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center justify-center w-8 h-8 rounded border border-accent/30 text-accent">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">architecture</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                AG<span className="text-accent">+</span>
              </h2>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Ingeniería de detalle, gerenciamiento de obras y consultoría estratégica para el desarrollo de infraestructura de alto impacto.
            </p>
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