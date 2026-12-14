import React from 'react';
import { motion } from 'framer-motion';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';

interface FooterProps {
  onNavigate?: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent, view: string) => {
    if (onNavigate && isPlainLeftClick(e)) {
      e.preventDefault();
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
                width={95}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-[32px] w-auto object-contain opacity-80"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-8">
              Ingeniería de detalle, gerenciamiento de obras y consultoría estratégica para el desarrollo de infraestructura de alto impacto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.linkedin.com/company/ag-ingenieros-asociados/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-tertiary group hover:!bg-[#0077b5] hover:!border-[#0077b5]"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span className="text-[12px] font-bold uppercase tracking-widest">LinkedIn</span>
              </a>
            </div>
          </div>

          <nav aria-label="Navegación del pie">
            <p className="text-white font-bold uppercase tracking-widest text-xs mb-6">Navegación</p>
            <ul className="space-y-4">
              {[
                { label: 'Inicio', view: 'home' },
                { label: 'Gerenciamiento y Consultoría', view: 'gerenciamiento' },
                { label: 'Desarrollos Inmobiliarios', view: 'desarrollos' },
                { label: 'Obras y Construcción', view: 'construccion' },
                { label: 'Quiénes Somos', view: 'company' },
                { label: 'Proyectos', view: 'projects-list' },
                { label: 'Capacidades', view: 'capabilities' },
                { label: 'Método', view: 'method' },
                { label: 'Socios', view: 'partners' },
                { label: 'Contacto', view: 'contact' }
              ].map((item, idx) => (
                <li key={idx}>
                  <motion.a
                    href={getHrefForView(item.view)}
                    whileHover={{ x: 5, color: '#C5B358' }}
                    onClick={(e) => handleLinkClick(e, item.view)}
                    data-magnetic
                    className="text-gray-400 transition-colors text-sm text-left px-2 py-2.5 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-accent group-hover:w-3 transition-all duration-300"></span>
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-white font-bold uppercase tracking-widest text-xs mb-6">Contacto Directo</p>
            <ul className="space-y-4 font-mono text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="material-symbols-outlined text-accent/50 text-base">call</span>
                +54 11 3235-3357
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="material-symbols-outlined text-accent/50 text-base">mail</span>
                info@agmas.com.ar
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="material-symbols-outlined text-accent/50 text-base">calendar_month</span>
                Lun - Vie / 09:00 - 18:00
              </li>
            </ul>
          </div>

          <div>
            <p className="text-white font-bold uppercase tracking-widest text-xs mb-6">Sede Central</p>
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
            © 2026 AG+ Ingenieros Asociados. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-4">
            <a href="http://agencia360.com.ar/" target="_blank" rel="noopener noreferrer" className="text-gray-700 text-[12px] font-mono hover:text-accent transition-colors">
                Hecho en Córdoba por Agencia 360
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
