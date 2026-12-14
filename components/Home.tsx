import React from 'react';
import Hero from './Hero';
import Projects, { Project } from './Projects';
import Company from './Company';
import Capabilities from './Capabilities';
import Method from './Method';
import Trust from './Trust';
import Partners from './Partners';
import Contact from './Contact';
import BusinessAreas from './BusinessAreas';
import Actualidad from './Actualidad';

interface HomeProps {
  onNavigate: (view: string) => void;
  onProjectSelect?: (project: Project) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onProjectSelect }) => {
  return (
    <>
      {/* 1. Hero (Gestión profesional en obras y proyectos) */}
      <Hero onNavigate={onNavigate} />

      {/* 2. PORTFOLIO SELECCIONADO / PROYECTOS DESTACADOS */}
      <Projects 
        onProjectSelect={onProjectSelect} 
        onViewAll={() => onNavigate('projects-list')} 
      />

      {/* 3. QUIÉNES SOMOS (quienes somos) */}
      <Company isSection={true} onNavigate={onNavigate} />

      {/* 4. CAPACIDADES (capacidades y servicios) */}
      <Capabilities isSection={true} onNavigate={onNavigate} />

      {/* 5. MÉTODO DE TRABAJO (nuestro método) */}
      <Method isSection={true} onNavigate={onNavigate} />

      {/* 6. ÁREAS DE NEGOCIO (áreas de negocio) */}
      <BusinessAreas onNavigate={onNavigate} />

      {/* 7. NUESTRA ACTUALIDAD (nuestra actualidad) */}
      <Actualidad 
        onProjectSelect={onProjectSelect}
        onNavigate={onNavigate}
      />

      {/* 8. SOCIOS FUNDADORES (socios fundadores) */}
      <Partners isSection={true} onNavigate={onNavigate} />

      {/* 9. CONTACTO (Conversión final) */}
      <Contact isSection={true} />
    </>
  );
};

export default Home;