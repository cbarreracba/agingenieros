import React, { useEffect, useState, useCallback } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Home from './components/Home';
import Company from './components/Company';
import Capabilities from './components/Capabilities';
import Method from './components/Method';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import ProjectsList from './components/ProjectsList';
import Admin from './components/Admin';
import ScrollProgress from './components/ScrollProgress';
import Preloader from './components/Preloader';
import { Project, getProjects, getBasePath } from './components/projectData';
import Gerenciamiento from './pages/Gerenciamiento';
import Desarrollos from './pages/Desarrollos';
import Construccion from './pages/Construccion';
import CVPrint from './components/CVPrint';
import Brochure from './components/Brochure';
import { resetScroll } from './utils/scroll';
import SEO from './components/SEO';
import { OrganizationJsonLd, ServiceJsonLd } from './components/JsonLd';

// --- OLD PRELOADER REMOVED ---

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentView, setCurrentView] = useState('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPartnerCV, setSelectedPartnerCV] = useState<string | null>(null);
  
  // Transition States
  const [isTransitioning, setIsTransitioning] = useState(false); // Controls overlay
  const [isExiting, setIsExiting] = useState(false); // Controls content animation

  // --- METADATOS POR VISTA ---
  // Una sola fuente de verdad para title, description y canonical.
  // Antes esto era un useEffect que pisaba document.title y dejaba el canonical
  // fijo en la home, por lo que ninguna ruta interna se indexaba.
  const SEO_BY_VIEW: Record<string, { title?: string; description?: string; image?: string; path: string; noindex?: boolean }> = {
    home: {
      path: '/',
    },
    company: {
      title: 'Quiénes Somos | AG+',
      description: 'AG+ acompaña obras y proyectos desde una lógica de gestión orientada al control, la trazabilidad y la toma de decisiones.',
      path: '/nosotros',
    },
    'projects-list': {
      title: 'Portfolio de Proyectos | AG+',
      description: 'Teatro Colón, Centro Cultural Kirchner, City Center Rosario, Hospital Pasteur y más obras de gran escala gestionadas por nuestros socios.',
      path: '/proyectos',
    },
    capabilities: {
      title: 'Capacidades y Servicios | AG+',
      description: 'Gerenciamiento de obras, consultoría técnica, dirección de obra, auditoría y gestión económica de proyectos de alta complejidad.',
      path: '/capacidades',
    },
    method: {
      title: 'Método de Trabajo | AG+',
      description: 'Evaluación inicial, planificación técnica y económica, seguimiento y control, cierre y evaluación. Procedimientos claros y trazabilidad total.',
      path: '/metodo',
    },
    partners: {
      title: 'Socios Fundadores | AG+',
      description: 'Ariel Bevilacqua y Gabriel Velásquez: más de 30 años de trayectoria en ingeniería civil, infraestructura y desarrollos de alta complejidad.',
      path: '/socios',
    },
    contact: {
      title: 'Contacto | AG+',
      description: 'Si necesitás evaluar una obra o proyecto, AG+ puede analizar el caso y proponer una forma de intervención. La primera instancia es sin cargo.',
      path: '/contacto',
    },
    gerenciamiento: {
      title: 'Gerenciamiento y Consultoría | AG+',
      description: 'Gerenciamos, auditamos y dirigimos obras de alta complejidad con trazabilidad en cada etapa. La primera instancia es sin cargo.',
      path: '/gerenciamiento',
    },
    desarrollos: {
      title: 'Desarrollos Inmobiliarios | AG+',
      description: 'Evaluamos, proyectamos, financiamos y ejecutamos desarrollos inmobiliarios con criterio técnico y ecuación económica comprobable.',
      path: '/desarrollos',
    },
    construccion: {
      title: 'Obras y Construcción | AG+',
      description: 'Ejecución integral bajo modelo EPC: logística, ingeniería y administración de obra aplicadas a proyectos de magnitud.',
      path: '/construccion',
    },
    brochure: { title: 'Brochure Corporativo | AG+', path: '/brochure', noindex: true },
    admin:    { title: 'Admin | AG+', path: '/admin', noindex: true },
    notfound: { title: 'Página no encontrada | AG+', description: 'La página que buscás no existe o cambió de dirección.', path: '/404', noindex: true },
  };

  const currentSeo = selectedProject
    ? {
        title: `${selectedProject.title} | AG+ Proyectos`,
        description: (selectedProject as any).description || undefined,
        image: (selectedProject as any).image || undefined,
        path: `/proyectos/${selectedProject.slug}`,
        noindex: false,
      }
    : currentView === 'cv'
      ? {
          title: `CV ${selectedPartnerCV === 'ariel' ? 'Ariel Bevilacqua' : 'Gabriel Velásquez'} | AG+`,
          description: undefined,
          path: `/cv/${selectedPartnerCV}`,
          noindex: true,
        }
      : SEO_BY_VIEW[currentView] ?? SEO_BY_VIEW.home;

  // --- NAVIGATION LOGIC ---

  const syncStateFromUrl = useCallback(async () => {
    let path = window.location.pathname;
    const basePath = getBasePath();
    if (basePath && path.startsWith(basePath)) {
      path = path.slice(basePath.length) || '/';
    }
    
    if (path.startsWith('/proyectos/') && path.split('/').length > 2) {
      const slug = path.split('/proyectos/')[1];
      if (slug) {
        const projects = await getProjects();
        const found = projects.find(p => p.slug === slug);
        if (found) {
          setSelectedProject(found);
          return; 
        }
      }
    }

    setSelectedProject(null);
    switch (path) {
      case '/nosotros': setCurrentView('company'); break;
      case '/proyectos': setCurrentView('projects-list'); break;
      case '/projects-list': setCurrentView('projects-list'); break; 
      case '/capacidades': setCurrentView('capabilities'); break;
      case '/metodo': setCurrentView('method'); break;
      case '/socios': setCurrentView('partners'); break;
      case '/contacto': setCurrentView('contact'); break;
      case '/gerenciamiento': setCurrentView('gerenciamiento'); break;
      case '/desarrollos': setCurrentView('desarrollos'); break;
      case '/construccion': setCurrentView('construccion'); break;
      case '/brochure': setCurrentView('brochure'); break;
      case '/admin': setCurrentView('admin'); break;
      case '/cv/ariel': 
        setCurrentView('cv'); 
        setSelectedPartnerCV('ariel');
        break;
      case '/cv/gabriel': 
        setCurrentView('cv'); 
        setSelectedPartnerCV('gabriel');
        break;
      case '/':
      case '':
        setCurrentView('home');
        break;
      // Cualquier otra URL es un 404 real, no la home disfrazada.
      default: setCurrentView('notfound'); break;
    }
  }, []);

  // --- LOADING SIMULATION & ASSET TRACKING ---
  useEffect(() => {
    // Phase 1: Initial Mount
    setProgress(20);

    const handleLoad = () => {
      setProgress(100);
      setTimeout(() => setLoading(false), 800);
    };

    window.addEventListener('load', handleLoad);

    // Initial Data Fetch
    syncStateFromUrl().then(() => {
      setProgress(prev => Math.max(prev, 60));
      // If window already loaded, trigger finish
      if (document.readyState === 'complete') {
        handleLoad();
      }
    });

    // Handle PopState for back/forward
    const handlePopState = () => {
      performTransition(() => {
        syncStateFromUrl();
      });
    };
    window.addEventListener('popstate', handlePopState);

    // --- LENIS SMOOTH SCROLL INIT ---
    let lenisInstance: any = null;
    let rafId = 0;

    // Si el sistema pide movimiento reducido, no se engancha el smooth scroll:
    // Lenis secuestra el scroll nativo y es justo lo que hay que evitar.
    const prefiereMenosMovimiento =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // @ts-ignore
    if (window.Lenis && !prefiereMenosMovimiento) {
      // @ts-ignore
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      // @ts-ignore
      function raf(time) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
      
      // Update ScrollReveal or scroll hooks if needed
      (window as any).lenis = lenis;
      lenisInstance = lenis;
    }

    // Cleanup
    return () => {
      if (lenisInstance) { lenisInstance.destroy(); (window as any).lenis = undefined; }
      cancelAnimationFrame(rafId);
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [syncStateFromUrl]);

  // --- REFINED TRANSITION LOGIC ---
  const performTransition = (callback: () => void) => {
    if (isTransitioning) {
        callback(); 
        return;
    }
    
    // 1. Trigger Exit Animation (Fade out + Slide Up)
    setIsExiting(true);
    setIsTransitioning(true);

    // 2. Wait for exit animation to almost finish (400ms matches CSS)
    setTimeout(() => {
      callback(); // Swap Data
      resetScroll(); 
      
      // 3. Reset states to trigger Enter Animation
      setIsExiting(false);
      
      // Small buffer to allow DOM to paint before removing overlay lock if needed
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);

    }, 400); // Duration of luxury-exit
  };

  const getPathForView = (view: string) => {
    switch (view) {
      case 'home': return '/';
      case 'company': return '/nosotros';
      case 'projects-list': return '/proyectos';
      case 'capabilities': return '/capacidades';
      case 'method': return '/metodo';
      case 'partners': return '/socios';
      case 'contact': return '/contacto';
      case 'gerenciamiento': return '/gerenciamiento';
      case 'desarrollos': return '/desarrollos';
      case 'construccion': return '/construccion';
      case 'brochure': return '/brochure';
      case 'admin': return '/admin';
      case 'cv': return `/cv/${selectedPartnerCV}`;
      default: return '/';
    }
  };

  // Helper to safely update history
  const safePushState = (state: any, title: string, url: string) => {
    try {
      window.history.pushState(state, title, url);
    } catch (e) {
      console.warn("History API restricted in this environment:", e);
    }
  };

  const handleNavigate = (view: string) => {
    if (view === currentView && !selectedProject) return;
    
    performTransition(() => {
      setCurrentView(view);
      setSelectedProject(null);
      const path = getBasePath() + getPathForView(view);
      safePushState({ view }, '', path);
    });
  };

  const handlePartnerCVSelect = (partnerId: string) => {
    performTransition(() => {
      setSelectedPartnerCV(partnerId);
      setCurrentView('cv');
      safePushState({ view: 'cv', partnerId }, '', `${getBasePath()}/cv/${partnerId}`);
    });
  };

  const handleProjectSelect = (project: Project) => {
    performTransition(() => {
      setSelectedProject(project);
      safePushState({ projectId: project.id }, '', `${getBasePath()}/proyectos/${project.slug}`);
    });
  };

  const handleBackToProjects = () => {
    performTransition(() => {
      setSelectedProject(null);
      setCurrentView('projects-list');
      safePushState({ view: 'projects-list' }, '', `${getBasePath()}/proyectos`);
    });
  };

  return (
    <HelmetProvider>
      <div className="relative min-h-screen bg-background-dark overflow-x-hidden selection:bg-accent selection:text-primary">
        <SEO
          title={currentSeo.title}
          description={currentSeo.description}
          image={(currentSeo as any).image}
          path={currentSeo.path}
          noindex={currentSeo.noindex}
        />
        <OrganizationJsonLd />
        {['gerenciamiento', 'desarrollos', 'construccion'].includes(currentView) && (
          <ServiceJsonLd
            name={(currentSeo.title || '').replace(' | AG+', '')}
            description={currentSeo.description || ''}
            path={currentSeo.path}
          />
        )}
        <ScrollProgress />
        {loading && <Preloader onComplete={() => setLoading(false)} />}
        
        <div className={`transition-opacity duration-1000 ease-out ${!loading ? 'opacity-100' : 'opacity-0'}`}>
          
          {!selectedProject && currentView !== 'admin' && currentView !== 'cv' && currentView !== 'brochure' && (
             <Header currentView={currentView} onNavigate={handleNavigate} />
          )}
          
          {/* 
              MAIN CONTAINER WITH DYNAMIC ANIMATION CLASSES
          */}
          <main 
              key={selectedProject ? `proj-${selectedProject.id}` : currentView}
              className={`min-h-screen ${isExiting ? 'animate-luxury-exit' : 'animate-luxury-enter'}`}
          >
            {selectedProject ? (
              <ProjectDetail 
                project={selectedProject} 
                onBack={handleBackToProjects} 
                onNavigate={handleNavigate}
              />
            ) : (
              <div>
                {currentView === 'home' && <Home onNavigate={handleNavigate} onProjectSelect={handleProjectSelect} />}
                {currentView === 'company' && <Company />}
                {currentView === 'capabilities' && <Capabilities />}
                {currentView === 'method' && <Method />}
                {currentView === 'partners' && <Partners onPartnerCVSelect={handlePartnerCVSelect} />}
                {currentView === 'contact' && <Contact />}
                {currentView === 'projects-list' && <ProjectsList onProjectSelect={handleProjectSelect} />}
                {currentView === 'gerenciamiento' && <Gerenciamiento onNavigate={handleNavigate} onProjectSelect={handleProjectSelect} onPartnerCVSelect={handlePartnerCVSelect} />}
                {currentView === 'desarrollos' && <Desarrollos onNavigate={handleNavigate} onProjectSelect={handleProjectSelect} onPartnerCVSelect={handlePartnerCVSelect} />}
                {currentView === 'construccion' && <Construccion onNavigate={handleNavigate} onProjectSelect={handleProjectSelect} onPartnerCVSelect={handlePartnerCVSelect} />}
                {currentView === 'cv' && selectedPartnerCV && (
                  <CVPrint 
                    partnerId={selectedPartnerCV} 
                    onBack={() => handleNavigate('partners')} 
                  />
                )}
                {currentView === 'brochure' && (
                  <Brochure onBack={() => handleNavigate('home')} />
                )}
                {currentView === 'admin' && <Admin />}
                {currentView === 'notfound' && (
                  <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
                    <p className="font-mono text-accent text-xs uppercase tracking-[0.3em] mb-6">Error 404</p>
                    <h1 className="text-4xl md:text-6xl font-display font-light text-white mb-6">
                      Esta página no existe
                    </h1>
                    <p className="text-gray-400 max-w-xl mb-10">
                      Puede que la dirección haya cambiado. Desde el inicio podés llegar a las áreas de negocio, al portfolio de proyectos y al contacto.
                    </p>
                    <button
                      onClick={() => handleNavigate('home')}
                      className="px-10 py-4 rounded-full border border-accent/40 text-accent text-xs font-bold uppercase tracking-[0.2em] hover:bg-accent hover:text-primary transition-colors"
                    >
                      Volver al inicio
                    </button>
                  </section>
                )}
              </div>
            )}
          </main>
          
          {!selectedProject && currentView !== 'admin' && currentView !== 'cv' && currentView !== 'brochure' && <Footer onNavigate={handleNavigate} />}
        </div>
      </div>
    </HelmetProvider>
  );
};

export default App;