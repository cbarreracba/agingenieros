import React, { useState } from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (view: string) => {
    // If we're already on home and the view is a home section, just scroll
    if (currentView === 'home') {
      const sectionIdMap: Record<string, string> = {
        'home': 'inicio',
        'contact': 'contacto'
      };

      const sectionId = sectionIdMap[view];
      if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setIsMenuOpen(false);
          return;
        }
      }
    }

    onNavigate(view);
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: 'Inicio', view: 'home' },
    { name: 'Quiénes Somos', view: 'company' },
    { name: 'Capacidades', view: 'capabilities' },
    { name: 'Método', view: 'method' },
    { name: 'Proyectos', view: 'projects-list' },
    { name: 'Socios', view: 'partners' },
    { name: 'Contacto', view: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => handleNavClick('home')}
          data-magnetic
        >
          <div className="flex items-center justify-center w-8 h-8 rounded border border-accent/30 text-accent group-hover:bg-accent/10 transition-colors">
            <span className="material-symbols-outlined text-xl">architecture</span>
          </div>
          <div className="text-2xl font-bold tracking-tight text-white">
            AG<span className="text-accent animate-glow">+</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.view)}
              data-magnetic
              className={`text-sm font-medium transition-colors duration-200 uppercase tracking-wide px-2 py-1 ${
                currentView === link.view ? 'text-accent' : 'text-gray-300 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <button 
            onClick={() => handleNavClick('contact')}
            data-magnetic
            className="group flex items-center gap-2 px-5 py-2.5 rounded border border-accent/40 text-accent text-sm font-semibold tracking-wide hover:bg-accent hover:text-primary transition-all duration-500 ease-luxury"
          >
            <span>Coordinar reunión</span>
            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform duration-500 ease-luxury">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden text-white p-2" onClick={toggleMenu}>
          <span className="material-symbols-outlined text-3xl">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation - Enhanced Transition - Full Screen */}
      <div
        className={`lg:hidden fixed top-20 left-0 w-full h-[calc(100vh-5rem)] bg-[#05121f] backdrop-blur-3xl overflow-y-auto transition-all duration-500 ease-luxury z-[60] ${
          isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        <nav className="flex flex-col p-8 gap-5">
          {navLinks.map((link, idx) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.view)}
              // Staggered Animation Delay based on index
              style={{ transitionDelay: isMenuOpen ? `${idx * 50 + 100}ms` : '0ms' }}
              className={`text-left text-sm font-medium transition-all duration-500 ease-out transform uppercase tracking-wide border-b border-white/5 pb-3 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              } ${
                currentView === link.view ? 'text-accent border-accent/20' : 'text-gray-300 hover:text-white hover:pl-2'
              }`}
            >
              {link.name}
            </button>
          ))}
          
          <div 
             style={{ transitionDelay: isMenuOpen ? `${navLinks.length * 50 + 100}ms` : '0ms' }}
             className={`transform transition-all duration-500 ease-out pt-4 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
          >
            <button 
                onClick={() => handleNavClick('contact')}
                className="group flex items-center gap-2 px-5 py-3 rounded border border-accent/40 text-accent text-sm font-semibold tracking-wide hover:bg-accent hover:text-primary transition-all duration-500 ease-luxury w-full justify-center"
            >
                <span>Coordinar reunión</span>
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform duration-500 ease-luxury">
                arrow_forward
                </span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;