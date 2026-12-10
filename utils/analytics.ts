// Eventos de conversión de GA4 (propiedad G-NZF9EQG3LH).
// Las vistas de página ya las cubre la "medición mejorada" del flujo de datos,
// que detecta los cambios de historial que hace el router de App.tsx.
// Este archivo es solo para los eventos propios.

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export function track(eventName: string, params: Record<string, any> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}

export {};
