import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE = 'https://agmas.com.ar';
const DEFAULT_IMAGE = `${SITE}/assets/og/agmas-og.jpg`;
const DEFAULT_TITLE = 'AG+ Ingenieros Asociados | Gerenciamiento y consultoría de obras';
const DEFAULT_DESC =
  'Gerenciamos, auditamos y dirigimos obras de alta complejidad con trazabilidad en cada etapa. Más de 30 años en infraestructura y arquitectura de gran escala.';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  /** Ruta canónica, ej. "/gerenciamiento". Si no se pasa, se lee de window.location. */
  path?: string;
  type?: 'website' | 'article';
  /** true en vistas que no deben indexarse: admin, CV, brochure, 404. */
  noindex?: boolean;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description = DEFAULT_DESC,
  image = DEFAULT_IMAGE,
  path,
  type = 'website',
  noindex = false,
}) => {
  const rawPath =
    path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  // Normaliza: sin barra final (salvo la raíz), sin query ni hash.
  const cleanPath =
    rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '') || '/';
  const canonical = `${SITE}${cleanPath}`;

  const siteTitle = !title
    ? DEFAULT_TITLE
    : title.includes('AG+')
      ? title
      : `${title} | AG+ Ingenieros Asociados`;

  return (
    <Helmet prioritizeSeoTags>
      <html lang="es-AR" />
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow'}
      />

      {/* OpenGraph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="AG+ Ingenieros Asociados" />
      <meta property="og:locale" content="es_AR" />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url" content={canonical} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:url" content={canonical} />
    </Helmet>
  );
};

export default SEO;
