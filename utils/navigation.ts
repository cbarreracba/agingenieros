import React from 'react';
import { getBasePath } from '../components/projectData';

export const VIEW_PATHS: Record<string, string> = {
  home: '/',
  company: '/nosotros',
  'projects-list': '/proyectos',
  capabilities: '/capacidades',
  method: '/metodo',
  partners: '/socios',
  contact: '/contacto',
  gerenciamiento: '/gerenciamiento',
  desarrollos: '/desarrollos',
  construccion: '/construccion',
  brochure: '/brochure',
  admin: '/admin',
};

/**
 * Devuelve la ruta absoluta (con basePath si aplica) para una vista o detalle.
 */
export function getHrefForView(view: string, param?: string | null): string {
  const basePath = getBasePath();
  if (view === 'cv' && param) {
    return `${basePath}/cv/${param}`;
  }
  if (view === 'project' && param) {
    return `${basePath}/proyectos/${param}`;
  }
  const path = VIEW_PATHS[view] ?? '/';
  return `${basePath}${path}`;
}

/**
 * True solo para clic izquierdo simple sin modificadores (abre en la misma pestana).
 * Ctrl/Cmd/Shift/Alt/clic medio conservan el comportamiento nativo del enlace.
 */
export function isPlainLeftClick(e: React.MouseEvent): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}
