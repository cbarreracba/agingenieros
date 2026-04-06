import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
}

const SEO: React.FC<SEOProps> = ({ 
  title = 'AG+ Ingenieros Asociados | Consultoría y Gerenciamiento',
  description = 'Especialistas en gerenciamiento de obras, consultoría técnica y auditoría de proyectos de alta complejidad en Argentina.',
  image = 'https://lh3.googleusercontent.com/d/1vA5-W9XwK-O8B_6Gg9P_pY5yI2n0PZ_M', // Default logo or hero image
  url = 'https://agingenieros.com.ar',
  type = 'website'
}) => {
  const siteTitle = title.includes('AG+') ? title : `${title} | AG+`;

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />

      {/* OpenGraph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO;
