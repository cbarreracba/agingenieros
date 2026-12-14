import React, { useEffect, useState, useCallback, lazy, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { Project, getProjects, getBasePath, initialProjects, sanitizeProjectImages } from './components/projectData';
import { resetScroll } from './utils/scroll';
import { getHrefForView, isPlainLeftClick, VIEW_PATHS } from './utils/navigation';
import SEO from './components/SEO';
import { OrganizationJsonLd, WebSiteJsonLd, ServiceJsonLd, BreadcrumbJsonLd } from './components/JsonLd';

import Company from './components/Company';
import Capabilities from './components/Capabilities';
import Method from './components/Method';
import Partners from './components/Partners';
import Contact from './components/Contact';
const ProjectDetail = lazy(() => import('./components/ProjectDetail'));
const ProjectsList = lazy(() => import('./components/ProjectsList'));
const Admin = lazy(() => import('./components/Admin'));
const Gerenciamiento = lazy(() => import('./pages/Gerenciamiento'));
const Desarrollos = lazy(() => import('./pages/Desarrollos'));
const Construccion = lazy(() => import('./pages/Construccion'));
const CVPrint = lazy(() => import('./components/CVPrint'));
const Brochure = lazy(() => import('./components/Brochure'));

interface ResolvedRoute {
  view: string;
  project: Project | null;
  partnerCV: string | null;
  pendingSlug: string | null;
}

const normalizeRoutePath = (rawPathname: string): string => {
  let path = rawPathname || '/';
  const basePath = getBasePath();
  if (basePath && path.startsWith(basePath)) {
    path = path.slice(basePath.length) || '/';
  }
  return path.replace(/\/+$/, '') || '/';
};

const resolveRouteSync = (rawPathname: string): ResolvedRoute => {
  const path = normalizeRoutePath(rawPathname);

  if (path.startsWith('/proyectos/')) {
    const slug = path.slice('/proyectos/'.length).split('/')[0];
    if (slug) {
      const fallback = initialProjects.find(p => p.slug === slug && !p.deleted);
      if (fallback) {
        return {
          view: 'projects-list',
          project: sanitizeProjectImages(fallback),
          partnerCV: null,
          pendingSlug: slug,
        };
      }
      return {
        view: 'project-loading',
        project: null,
        partnerCV: null,
        pendingSlug: slug,
      };
    }
  }

  switch (path) {
    case '/nosotros': return { view: 'company', project: null, partnerCV: null, pendingSlug: null };
    case '/proyectos':
    case '/projects-list': return { view: 'projects-list', project: null, partnerCV: null, pendingSlug: null };
    case '/capacidades': return { view: 'capabilities', project: null, partnerCV: null, pendingSlug: null };
    case '/metodo': return { view: 'method', project: null, partnerCV: null, pendingSlug: null };
    case '/socios': return { view: 'partners', project: null, partnerCV: null, pendingSlug: null };
    case '/contacto': return { view: 'contact', project: null, partnerCV: null, pendingSlug: null };
    case '/gerenciamiento': return { view: 'gerenciamiento', project: null, partnerCV: null, pendingSlug: null };
    case '/desarrollos': return { view: 'desarrollos', project: null, partnerCV: null, pendingSlug: null };
    case '/construccion': return { view: 'construccion', project: null, partnerCV: null, pendingSlug: null };
    case '/brochure': return { view: 'brochure', project: null, partnerCV: null, pendingSlug: null };
    case '/admin': return { view: 'admin', project: null, partnerCV: null, pendingSlug: null };
    case '/cv/ariel': return { view: 'cv', project: null, partnerCV: 'ariel', pendingSlug: null };
    case '/cv/gabriel': return { view: 'cv', project: null, partnerCV: 'gabriel', pendingSlug: null };
    case '/': return { view: 'home', project: null, partnerCV: null, pendingSlug: null };
    default: return { view: 'notfound', project: null, partnerCV: null, pendingSlug: null };
  }
};

const App: React.FC = () => {
  const [initialRoute] = useState<ResolvedRoute>(() =>
    resolveRouteSync(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [currentView, setCurrentView] = useState(initialRoute.view);
  const [selectedProject, setSelectedProject] = useState<Project | null>(initialRoute.project);
  const [selectedPartnerCV, setSelectedPartnerCV] = useState<string | null>(initialRoute.partnerCV);

  // Transition States
  const [isTransitioning, setIsTransitioning] = useState(false); // Controls overlay
  const [isExiting, setIsExiting] = useState(false); // Controls content animation

  // --- METADATOS POR VISTA ---
  // Una sola fuente de verdad para title, description y canonical.
  const SEO_BY_VIEW: Record<string, { title?: string; description?: string; image?: string; path: string; noindex?: boolean }> = {
    home: {
      path: '/',
    },
    company: {
      title: 'Quiénes Somos — Estudio de Ingeniería y Gestión | AG+',
      description: 'AG+ acompaña obras y proyectos en Argentina con una lógica de gestión orientada al control técnico, la trazabilidad y el resultado económico.',
      path: '/nosotros',
    },
    'projects-list': {
      title: 'Portfolio de Obras e Infraestructura en Argentina | AG+',
      description: 'Palacio Libertad (ex CCK), Teatro Colón, City Center Rosario, Hospital Pasteur, Acería SIDERSA y obras de gran escala dirigidas por AG+.',
      path: '/proyectos',
    },
    capabilities: {
      title: 'Capacidades en Ingeniería, Dirección y Auditoría | AG+',
      description: 'Gerenciamiento de obras, consultoría técnica, dirección de obra, auditoría y gestión económica de proyectos de alta complejidad.',
      path: '/capacidades',
    },
    method: {
      title: 'Método de Gestión y Trazabilidad de Obras | AG+',
      description: 'Evaluación inicial, planificación técnica y económica, seguimiento y control, cierre y evaluación. Procedimientos claros y trazabilidad total.',
      path: '/metodo',
    },
    partners: {
      title: 'Socios Fundadores — Ing. Bevilacqua y Velásquez | AG+',
      description: 'Ariel Bevilacqua y Gabriel Velásquez: más de 30 años de trayectoria en ingeniería civil, infraestructura y desarrollos de alta complejidad.',
      path: '/socios',
    },
    contact: {
      title: 'Contacto — Evaluación Técnica de Obras sin Cargo | AG+',
      description: 'Si necesitás evaluar una obra o proyecto en Argentina, AG+ analiza el caso y propone una intervención respaldada. Primera instancia sin cargo.',
      path: '/contacto',
    },
    gerenciamiento: {
      title: 'Gerenciamiento y Consultoría de Obras en Argentina | AG+',
      description: 'Gerenciamos, auditamos y dirigimos obras de alta complejidad con trazabilidad técnica y económica en cada etapa. Primera instancia sin cargo.',
      path: '/gerenciamiento',
    },
    desarrollos: {
      title: 'Desarrollos Inmobiliarios y Factibilidad Técnica | AG+',
      description: 'Evaluamos locación, estudio de mercado, ecuación económica y ejecución EPC para desarrollos inmobiliarios propios, de terceros o en sociedad.',
      path: '/desarrollos',
    },
    construccion: {
      title: 'Obras y Construcción bajo Modelo EPC en Argentina | AG+',
      description: 'Ejecución integral de obras civiles e industriales bajo modelo EPC: ingeniería, logística y administración con control de plazos y presupuesto.',
      path: '/construccion',
    },
    brochure: { title: 'Brochure Corporativo | AG+', path: '/brochure', noindex: true },
    admin:    { title: 'Admin | AG+', path: '/admin', noindex: true },
    notfound: { title: 'Página no encontrada | AG+', description: 'La página que buscás no existe o cambió de dirección.', path: '/404', noindex: true },
  };

  const currentSeo = selectedProject
    ? {
        title: `${selectedProject.title} | AG+ Proyectos`,
        description: selectedProject.description || undefined,
        image: selectedProject.image || undefined,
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
    const resolved = resolveRouteSync(window.location.pathname);
    setCurrentView(resolved.view);
    setSelectedProject(resolved.project);
    setSelectedPartnerCV(resolved.partnerCV);

    if (resolved.pendingSlug) {
      const projects = await getProjects();
      if (normalizeRoutePath(window.location.pathname) !== `/proyectos/${resolved.pendingSlug}`) {
        return;
      }
      const found = projects.find(p => p.slug === resolved.pendingSlug);
      if (found) {
        setSelectedProject(found);
        setCurrentView('projects-list');
      } else if (!resolved.project) {
        setSelectedProject(null);
        setCurrentView('notfound');
      }
    }
  }, []);

  useEffect(() => {
    syncStateFromUrl();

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

    const initLenis = () => {
      // @ts-ignore
      if (lenisInstance || !window.Lenis || prefiereMenosMovimiento) return;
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

      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      (window as any).lenis = lenis;
      lenisInstance = lenis;
    };

    initLenis();
    window.addEventListener('load', initLenis);

    return () => {
      if (lenisInstance) { lenisInstance.destroy(); (window as any).lenis = undefined; }
      cancelAnimationFrame(rafId);
      window.removeEventListener('load', initLenis);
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
    if (view === 'cv') return `/cv/${selectedPartnerCV}`;
    return VIEW_PATHS[view] ?? '/';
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

  const isProjectLoading = currentView === 'project-loading' && !selectedProject;

  const breadcrumbItems = selectedProject
    ? [
        { name: 'Inicio', path: '/' },
        { name: 'Proyectos', path: '/proyectos' },
        { name: selectedProject.title, path: `/proyectos/${selectedProject.slug}` },
      ]
    : !isProjectLoading && !currentSeo.noindex && currentView !== 'home'
      ? [
          { name: 'Inicio', path: '/' },
          { name: (currentSeo.title || '').replace(/\s*[—|].*$/, '').trim(), path: currentSeo.path },
        ]
      : null;

  return (
    <HelmetProvider>
      <div className="relative min-h-screen bg-background-dark overflow-x-hidden selection:bg-accent selection:text-primary">
        {!isProjectLoading && (
          <SEO
            title={currentSeo.title}
            description={currentSeo.description}
            image={currentSeo.image}
            path={currentSeo.path}
            noindex={currentSeo.noindex}
          />
        )}
        {!isProjectLoading && !currentSeo.noindex && <OrganizationJsonLd />}
        {!isProjectLoading && !selectedProject && currentView === 'home' && <WebSiteJsonLd />}
        {!isProjectLoading && breadcrumbItems && <BreadcrumbJsonLd items={breadcrumbItems} />}
        {!isProjectLoading && !selectedProject && ['gerenciamiento', 'desarrollos', 'construccion'].includes(currentView) && (
          <ServiceJsonLd
            name={(currentSeo.title || '').replace(' | AG+', '')}
            description={currentSeo.description || ''}
            path={currentSeo.path}
          />
        )}
        <ScrollProgress />

        <div>
          {!selectedProject && currentView !== 'admin' && currentView !== 'cv' && currentView !== 'brochure' && (
             <Header currentView={currentView} onNavigate={handleNavigate} />
          )}

          {/* MAIN CONTAINER WITH DYNAMIC ANIMATION CLASSES */}
          <main
            key={selectedProject ? `proj-${selectedProject.id}` : currentView}
            className={`min-h-screen ${isExiting ? 'animate-luxury-exit' : 'animate-luxury-enter'}`}
          >
            <Suspense fallback={<div className="min-h-screen bg-background-dark" aria-busy="true" />}>
              {isProjectLoading ? (
                <div className="min-h-screen bg-background-dark" aria-busy="true" />
              ) : selectedProject ? (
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
                      <a
                        href={getHrefForView('home')}
                        onClick={(e) => {
                          if (isPlainLeftClick(e)) {
                            e.preventDefault();
                            handleNavigate('home');
                          }
                        }}
                        className="btn btn-secondary"
                      >
                        Volver al inicio
                      </a>
                    </section>
                  )}
                </div>
              )}
            </Suspense>
          </main>

          {!selectedProject && currentView !== 'admin' && currentView !== 'cv' && currentView !== 'brochure' && <Footer onNavigate={handleNavigate} />}
        </div>
      </div>
    </HelmetProvider>
  );
};

export default App;
