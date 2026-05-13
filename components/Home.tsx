import React from 'react';
import Hero from './Hero';
import Projects, { Project } from './Projects';
import Company from './Company';
import Capabilities from './Capabilities';
import Method from './Method';
import Trust from './Trust';
import Partners from './Partners';
import Contact from './Contact';
import SEO from './SEO';
import BusinessAreas from './BusinessAreas';
import Actualidad from './Actualidad';

interface HomeProps {
  onNavigate: (view: string) => void;
  onProjectSelect?: (project: Project) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onProjectSelect }) => {
  return (
    <>
      <SEO />
      {/* 1. Hero (Propuesta de valor) */}
      <Hero onNavigate={onNavigate} />

      {/* 2. TRAYECTORIA (PAST PROJECTS) - El legado y la autoridad inicial */}
      <Projects 
        onProjectSelect={onProjectSelect} 
        onViewAll={() => onNavigate('projects-list')} 
      />

      {/* 3. NUESTRA ACTUALIDAD - Demostración de actividad y vigencia inmediata */}
      <Actualidad 
        onProjectSelect={onProjectSelect}
        onNavigate={onNavigate}
      />

      {/* 4. CONFIANZA Y ESTADÍSTICAS - Respaldo numérico acumulado */}
      <Trust />

      {/* 5. ÁREAS DE NEGOCIO - Mapa de soluciones para navegación rápida */}
      <BusinessAreas onNavigate={onNavigate} />

      {/* 6. MÉTODO DE TRABAJO - El expertise aplicado paso a paso */}
      <Method isSection={true} onNavigate={onNavigate} />

      {/* 7. QUIÉNES SOMOS (Identidad institucional) */}
      <Company isSection={true} onNavigate={onNavigate} />

      {/* 8. CAPACIDADES (Detalle técnico de intervención) */}
      <Capabilities isSection={true} onNavigate={onNavigate} />

      {/* 9. SOCIOS FUNDADORES - El factor humano y cierre de autoridad antes de contacto */}
      <Partners isSection={true} onNavigate={onNavigate} />

      {/* 10. CONTACTO - Conversión final */}
      <Contact isSection={true} />
    </>
  );
};

export default Home;