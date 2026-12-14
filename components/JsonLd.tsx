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
  logo: `${SITE}/assets/images/logo-schema.png`,
  image: `${SITE}/assets/og/agmas-og.jpg`,
  description:
    'Gerenciamiento, consultoría técnica, dirección de obra y auditoría de proyectos de construcción de alta complejidad en Argentina.',
  email: 'info@agmas.com.ar',
  telephone: '+541132353357',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Alicia Moreau de Justo 1200, Piso 4',
    addressLocality: 'Ciudad Autónoma de Buenos Aires',
    addressRegion: 'CABA',
    postalCode: 'C1107',
    addressCountry: 'AR',
  },
  sameAs: ['https://www.linkedin.com/company/ag-ingenieros-asociados/'],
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
      telephone: '+541132353357',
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

export const WebSiteJsonLd: React.FC = () => (
  <Helmet>
    <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: 'AG+ Ingenieros Asociados',
        inLanguage: 'es-AR',
        publisher: { '@id': `${SITE}/#organization` },
      })}
    </script>
  </Helmet>
);

interface ServiceProps {
  name: string;
  description: string;
  path: string;
}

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

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export const BreadcrumbJsonLd: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => (
  <Helmet>
    <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${SITE}${item.path}`,
        })),
      })}
    </script>
  </Helmet>
);

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQJsonLd: React.FC<{ items: FAQItem[] }> = ({ items }) => (
  <Helmet>
    <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      })}
    </script>
  </Helmet>
);
