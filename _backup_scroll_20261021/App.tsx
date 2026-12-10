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

  // --- DYNAMIC TITLE UPDATE ---
  useEffect(() => {
    let title = "AG+ Ingenieros Asociados";
    if (selectedProject) {
        title = `${selectedProject.title} | AG+ Proyectos`;
    } else {
        switch (currentView) {
            case 'home': title = "AG+ Ingenieros Asociados | Consultoría y Gerenciamiento"; break;
            case 'company': title = "Quiénes Somos | AG+"; break;
            case 'projects-list': title = "Portfolio de Proyectos | AG+"; break;
            case 'capabilities': title = "Capacidades y Servicios | AG+"; break;
            case 'method': title = "Método de Trabajo | AG+"; break;
            case 'partners': title = "Socios Fundadores | AG+"; break;
            case 'contact': title = "Contacto | AG+"; break;
            case 'gerenciamiento': title = "Gerenciamiento y Consultoría | AG+"; break;
            case 'desarrollos': title = "Desarrollos Inmobiliarios | AG+"; break;
            case 'construccion': title = "Obras y Construcción | AG+"; break;
            case 'brochure': title = "Brochure Corporativo | AG+"; break;
            case 'cv': title = `CV ${selectedPartnerCV === 'ariel' ? 'Ariel Bevilacqua' : 'Gabriel Velásquez'} | AG+`; break;
        }
    }
    document.title = title;
  }, [currentView, selectedProject]);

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
      default: setCurrentView('home'); break;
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
    // @ts-ignore
    if (window.Lenis) {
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
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
      
      // Update ScrollReveal or scroll hooks if needed
      // window.lenis = lenis;
    }

    // Cleanup
    return () => {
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
      window.scrollTo({ top: 0, behavior: 'auto' }); 
      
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
              className={`min-h-screen transform will-change-transform ${isExiting ? 'animate-luxury-exit' : 'animate-luxury-enter'}`}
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