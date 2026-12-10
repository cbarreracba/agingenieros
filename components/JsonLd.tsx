import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE = 'https://agmas.com.ar';

const organization = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#organization`,
  name: 'AG+ Ingenieros Asociados',
  alternateName: 'AG+',
  url: SITE,
  image: `${SITE}/assets/og/agmas-og.jpg`,
  description:
    'Gerenciamiento, consultoría técnica, dirección de obra y auditoría de proyectos de construcción de alta complejidad en Argentina.',
  email: 'info@agmas.com.ar',
  areaServed: { '@type': 'Country', name: 'Argentina' },
  knowsAbout: [
    'Gerenciamiento de obras',
    'Consultoría de ingeniería',
    'Dirección técnica de obra',
    'Auditoría de obras',
    'Gestión económica de proyectos',
    'Desarrollos inmobiliarios',
    'Construcción EPC',
  ],
  employee: [
    {
      '@type': 'Person',
      name: 'Ariel Bevilacqua',
      jobTitle: 'Ingeniero en Construcciones — Gerenciamiento y Dirección de Obra',
      telephone: '+541122866129',
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica Nacional, Córdoba' },
    },
    {
      '@type': 'Person',
      name: 'Gabriel Velásquez',
      jobTitle: 'Ingeniero Civil — Consultoría y Gestión Económica',
      telephone: '+541132353357',
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Nacional del Sur' },
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'ventas',
      email: 'info@agmas.com.ar',
      availableLanguage: ['es'],
      areaServed: 'AR',
    },
  ],
};

export const OrganizationJsonLd: React.FC = () => (
  <Helmet>
    <script type="application/ld+json">{JSON.stringify(organization)}</script>
  </Helmet>
);

interface ServiceProps { name: string; description: string; path: string; }

export const ServiceJsonLd: React.FC<ServiceProps> = ({ name, description, path }) => (
  <Helmet>
    <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        url: `${SITE}${path}`,
        provider: { '@id': `${SITE}/#organization` },
        areaServed: { '@type': 'Country', name: 'Argentina' },
      })}
    </script>
  </Helmet>
);
