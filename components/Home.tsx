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

      {/* Áreas de Negocio (Inyectado por el usuario) */}
      <BusinessAreas onNavigate={onNavigate} />

      {/* 2. Quienes Somos resumido */}
      <Company isSection={true} onNavigate={onNavigate} />

      {/* 3. Capacidades resumidas */}
      <Capabilities isSection={true} onNavigate={onNavigate} />

      {/* 4. Método de trabajo */}
      <Method isSection={true} onNavigate={onNavigate} />

      {/* 5. Confianza y Estadísticas */}
      <Trust />

      {/* 5. Proyectos destacados */}
      <Projects 
        onProjectSelect={onProjectSelect} 
        onViewAll={() => onNavigate('projects-list')} 
      />

      {/* 5. Socios Fundadores */}
      <Partners isSection={true} onNavigate={onNavigate} />

      {/* 7. Contacto */}
      <Contact isSection={true} />
    </>
  );
};

export default Home;