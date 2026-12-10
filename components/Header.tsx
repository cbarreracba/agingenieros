import { smoothScrollTo } from '../utils/scroll';
import { getHrefForView, isPlainLeftClick } from '../utils/navigation';
import React, { useState, useRef } from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (view: string) => {
    // If we're already on home and the view is its section, scroll
    if (currentView === 'home') {
      const sectionIdMap: Record<string, string> = {
        'home': 'inicio',
        'contact': 'contacto'
      };
      const sectionId = sectionIdMap[view];
      if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          smoothScrollTo(element);
          setIsMenuOpen(false);
          setActiveDropdown(null);
          return;
        }
      }
    }
    onNavigate(view);
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleNavLink = (e: React.MouseEvent, view: string) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    handleNavClick(view);
  };

  const handleMouseEnter = (menu: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 300); // Guard delay to avoid flickers
  };

  const businessUnits = [
    { name: 'Gerenciamiento y Consultoría', view: 'gerenciamiento', icon: 'engineering' },
    { name: 'Desarrollos Inmobiliarios', view: 'desarrollos', icon: 'apartment' },
    { name: 'Obras y Construcción', view: 'construccion', icon: 'construction' },
  ];

  const companyLinks = [
    { name: 'Quiénes Somos', view: 'company' },
    { name: 'Nuestro Método', view: 'method' },
    { name: 'Socios Fundadores', view: 'partners' },
  ];

  const isViewInBusiness = businessUnits.some(u => currentView === u.view);
  const isViewInCompany = companyLinks.some(u => currentView === u.view);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href={getHrefForView('home')}
          onClick={(e) => handleNavLink(e, 'home')}
          aria-label="AG+ Ingenieros Asociados — Inicio"
          className="flex items-center cursor-pointer group"
        >
          <img
            src="/assets/images/logohead.svg"
            alt="AG+ Ingenieros Asociados"
            width={95}
            height={32}
            fetchPriority="high"
            className="h-[32px] w-auto object-contain group-hover:opacity-80 transition-opacity"
          />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-8">
          <a
            href={getHrefForView('home')}
            onClick={(e) => handleNavLink(e, 'home')}
            className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors py-3 ${
              currentView === 'home' ? 'text-accent' : 'text-gray-300 hover:text-white'
            }`}
          >
            Inicio
          </a>

          {/* Business Units Dropdown */}
          <div
            className="relative h-20 flex items-center"
            onMouseEnter={() => handleMouseEnter('business')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              aria-expanded={activeDropdown === 'business'}
              onClick={() => setActiveDropdown(prev => (prev === 'business' ? null : 'business'))}
              className={`flex items-center gap-1 text-xs font-bold uppercase tracking-[0.2em] transition-colors py-3 ${
                isViewInBusiness ? 'text-accent' : 'text-gray-300 hover:text-white'
              }`}
            >
              Áreas de Negocio
              <span aria-hidden="true" className={`material-symbols-outlined text-lg transition-transform duration-300 ${activeDropdown === 'business' ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>

            {/* Dropdown Content */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 w-72 glass-nav border border-white/10 rounded-xl overflow-hidden transition-all duration-300 origin-top shadow-2xl ${
                activeDropdown === 'business' ? 'opacity-100 scale-y-100 py-2' : 'opacity-0 scale-y-0 pointer-events-none'
              }`}
            >
              {businessUnits.map((unit) => (
                <a
                  key={unit.view}
                  href={getHrefForView(unit.view)}
                  onClick={(e) => handleNavLink(e, unit.view)}
                  className={`w-full text-left px-5 py-4 flex items-center gap-4 transition-colors hover:bg-accent/10 group/item ${
                    currentView === unit.view ? 'text-accent' : 'text-gray-300'
                  }`}
                >
                  <span aria-hidden="true" className={`material-symbols-outlined text-xl group-hover/item:scale-110 transition-transform ${currentView === unit.view ? 'text-accent' : 'text-gray-400'}`}>
                    {unit.icon}
                  </span>
                  <span className="text-[12px] font-bold uppercase tracking-widest">{unit.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Dropdown */}
          <div
            className="relative h-20 flex items-center"
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              aria-expanded={activeDropdown === 'company'}
              onClick={() => setActiveDropdown(prev => (prev === 'company' ? null : 'company'))}
              className={`flex items-center gap-1 text-xs font-bold uppercase tracking-[0.2em] transition-colors py-3 ${
                isViewInCompany ? 'text-accent' : 'text-gray-300 hover:text-white'
              }`}
            >
              La Empresa
              <span aria-hidden="true" className={`material-symbols-outlined text-lg transition-transform duration-300 ${activeDropdown === 'company' ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>

            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 w-56 glass-nav border border-white/10 rounded-xl overflow-hidden transition-all duration-300 origin-top shadow-2xl ${
                activeDropdown === 'company' ? 'opacity-100 scale-y-100 py-2' : 'opacity-0 scale-y-0 pointer-events-none'
              }`}
            >
              {companyLinks.map((link) => (
                <a
                  key={link.view}
                  href={getHrefForView(link.view)}
                  onClick={(e) => handleNavLink(e, link.view)}
                  className={`block w-full text-left px-5 py-4 transition-colors hover:bg-accent/10 ${
                    currentView === link.view ? 'text-accent' : 'text-gray-300'
                  }`}
                >
                  <span className="text-[12px] font-bold uppercase tracking-widest">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          <a
            href={getHrefForView('projects-list')}
            onClick={(e) => handleNavLink(e, 'projects-list')}
            className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors py-3 ${
              currentView === 'projects-list' ? 'text-accent' : 'text-gray-300 hover:text-white'
            }`}
          >
            Proyectos
          </a>

          <a
            href={getHrefForView('contact')}
            onClick={(e) => handleNavLink(e, 'contact')}
            className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors py-3 ${
              currentView === 'contact' ? 'text-accent' : 'text-gray-300 hover:text-white'
            }`}
          >
            Contacto
          </a>
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center">
          <a
            href={getHrefForView('contact')}
            onClick={(e) => handleNavLink(e, 'contact')}
            className="btn btn-nav group"
          >
            <span>Consultar Proyecto</span>
            <span aria-hidden="true" className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform duration-500">
              arrow_forward
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          className="lg:hidden text-white p-2"
          onClick={toggleMenu}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-3xl">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Upgrade */}
      <div
        className={`lg:hidden fixed top-20 left-0 w-full h-[calc(100vh-5rem)] bg-[#05121f] backdrop-blur-3xl overflow-y-auto transition-all duration-700 ease-luxury z-[60] flex flex-col ${
          isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Navegación móvil" className="flex flex-col p-8 gap-8">
          <a href={getHrefForView('home')} onClick={(e) => handleNavLink(e, 'home')} className="text-2xl font-bold uppercase tracking-widest text-accent text-left">Inicio</a>

          <div className="space-y-4">
            <p className="text-accent text-[12px] font-bold uppercase tracking-widest opacity-60">Áreas de Negocio</p>
            {businessUnits.map((unit) => (
              <a
                key={unit.view}
                href={getHrefForView(unit.view)}
                onClick={(e) => handleNavLink(e, unit.view)}
                className={`w-full text-left text-xl font-light tracking-tight pb-2 border-b border-white/5 flex justify-between items-center ${currentView === unit.view ? 'text-accent' : 'text-gray-300'}`}
              >
                {unit.name}
                <span aria-hidden="true" className="material-symbols-outlined text-accent/40">{unit.icon}</span>
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <p className="text-accent text-[12px] font-bold uppercase tracking-widest opacity-60">La Empresa</p>
            {companyLinks.map((link) => (
              <a
                key={link.view}
                href={getHrefForView(link.view)}
                onClick={(e) => handleNavLink(e, link.view)}
                className={`block w-full text-left text-xl font-light tracking-tight pb-2 border-b border-white/5 ${currentView === link.view ? 'text-accent' : 'text-gray-300'}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <a href={getHrefForView('projects-list')} onClick={(e) => handleNavLink(e, 'projects-list')} className="text-2xl font-bold uppercase tracking-widest text-gray-300 text-left">Proyectos</a>
          <a href={getHrefForView('contact')} onClick={(e) => handleNavLink(e, 'contact')} className="text-2xl font-bold uppercase tracking-widest text-gray-300 text-left">Contacto</a>

          <div className="mt-auto pt-8">
            <a
              href={getHrefForView('contact')}
              onClick={(e) => handleNavLink(e, 'contact')}
              className="btn btn-primary btn-block group"
            >
              <span>Consultar Proyecto</span>
              <span aria-hidden="true" className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
