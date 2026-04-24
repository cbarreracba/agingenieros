
import { db } from '../firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../utils/firestoreError';

export interface GalleryImage {
  url: string;
  caption?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  role: string;
  status: string;
  description: string;
  fullDescription: string;
  image: string;
  gallery: GalleryImage[];
  challenge: string;
  approach: string;
  specs: {
    location?: string;
    year: string;
    surface?: string;
    client?: string;
    services: string[];
  };
  highlighted: boolean;
  highlightedGerenciamiento?: boolean;
  highlightedDesarrollos?: boolean;
  highlightedConstruccion?: boolean;
  confidential: boolean;
  visible: boolean;
  order?: number;
  createdAt: string;
}

export const getBasePath = () => {
  if (typeof window !== 'undefined') {
    if (window.location.pathname.startsWith('/prueba')) {
      return '/prueba';
    }
  }
  return '';
};

// Image Optimization Utilities
export const getOptimizedImage = (url: string, width: number = 1200) => {
  if (!url) return '';
  if (url.includes('googleusercontent.com') && !url.includes('=')) {
     return `${url}=w${width}-q85-rw`; 
  }
  return url;
};

export const generateSrcSet = (url: string) => {
   if (!url || !url.includes('googleusercontent.com') || url.includes('=')) return undefined;
   const widths = [640, 750, 828, 1080, 1200, 1920]; 
   const isWebP = true; // We want to force webp on srcset as well
   return widths.map(w => `${url}=w${w}-q85-rw ${w}w`).join(', ');
};

// Datos iniciales de respaldo (Fallback)
export const initialProjects: Project[] = [
  {
    id: 'palacio-libertad',
    slug: 'palacio-libertad-cck',
    title: "Palacio Libertad (ex CCK)",
    subtitle: "Centro cultural Domingo Faustino Sarmiento",
    category: "ARQUITECTURA",
    role: "Restauración y Puesta en Valor",
    status: "Finalizado",
    description: "La obra de arquitectura más importante de la República Argentina.",
    fullDescription: "Obra de arquitectura más importante de la república Argentina, catalogada por la revista National Geographics entre los cinco mejores centro de convenciones del mundo. La obra consta de 116000 m2. El proyecto proponía la restauración, reciclaje y puesta en valor de un edificio histórico, por un lado; y la incorporación de nuevos elementos arquitectónicos, por otro. Así, la intervención sobre el edificio se dividió en dos partes: el Área Histórica o Ceremonial, sobre la calle Sarmiento, que recibió los procesos de restauración al igual que la fachada; y el Área Industrial, sobre Avenida Corrientes, que es objeto de múltiples transformaciones en su interior con el propósito de albergar amplias salas de música y exposiciones dotadas de la más alta tecnología. Siendo junto al teatro Colón dos iconos de la arquitectura argentina y mundial.",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200",
    gallery: [{ url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200", caption: "Vista exterior - Palacio Libertad" }],
    challenge: "",
    approach: "",
    specs: {
      location: "CABA, Argentina",
      year: "2015",
      surface: "116.000 m²",
      client: "Estado Nacional",
      services: ["Restauración", "Reciclaje", "Puesta en valor", "Alta Tecnología"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: false,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'teatro-colon',
    slug: 'teatro-colon-restauracion',
    title: "Teatro Colón",
    subtitle: "Restauración y Adecuación Tecnológica",
    category: "ARQUITECTURA",
    role: "Restauración y Especialidades",
    status: "Finalizado",
    description: "Considerado uno de los cinco mejores teatros de ópera del mundo.",
    fullDescription: "Adecuaciones estructurales, puesta en valor e instalaciones de Areas laterales y subsuelos y Restauración del Foyer Principal y Salón Dorado del Teatro Colon. El Teatro Colón es un teatro de ópera de la ciudad de Buenos Aires. Por su tamaño, acústica y trayectoria, está considerado uno de los cinco mejores del mundo. Según una encuesta realizada por el experto en acústica Leo Beranek a destacados directores internacionales de ópera y de orquesta, el Teatro Colón posee la sala con la mejor acústica para ópera y la tercera mejor para conciertos del mundo. Su intervención se dividió en dos partes, una llamada Industrial, donde se hicieron refuerzos estructurales, construcciones de alta complejidad como sala de ensayos moderna y la instalación de tecnología de punta. La otra es la restauración del edificio histórico en manos de los profesionales más destacados de Sudamérica",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1200",
    gallery: [{ url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1200", caption: "Interior del Teatro Colón" }],
    challenge: "",
    approach: "",
    specs: {
      location: "CABA, Argentina",
      year: "2010",
      surface: "N/A",
      client: "GCBA",
      services: ["Adecuaciones estructurales", "Restauración histórica", "Tecnología de punta"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: false,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'city-center-rosario',
    slug: 'city-center-rosario-complejo',
    title: "City Center Rosario",
    subtitle: "Complejo de Entretenimiento y Convenciones",
    category: "ARQUITECTURA",
    role: "Construcción Integral",
    status: "Finalizado",
    description: "Complejo edilicio constituido por Hotel 5 estrellas, casino y convenciones.",
    fullDescription: "Construcción integral de complejo edilicio constituido por Hotel 5 estrellas, edificio comercial, gastronómico y salón de convenciones, edificio casino, estacionamiento subterráneo capac. 2000 cocheras, accesos vehiculares y peatonales. Sup. Cubierta: 132.000 m2",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1200",
    gallery: [{ url: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1200", caption: "Vista del complejo" }],
    challenge: "",
    approach: "",
    specs: {
      location: "Rosario, Santa Fe",
      year: "2009",
      surface: "132.000 m²",
      client: "Privado",
      services: ["Construcción integral", "Gerenciamiento de obra"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: false,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'hospital-pasteur',
    slug: 'hospital-pasteur-villa-maria',
    title: "Hospital Pasteur",
    subtitle: "Salud de Alta Complejidad",
    category: "SALUD",
    role: "Construcción Integral",
    status: "Finalizado",
    description: "Hospital de alta complejidad de 25.000 m2 de superficie.",
    fullDescription: "Construcción integral del Hospital de alta complejidad de 25000 m2 de superficie en Villa María, Córdoba.",
    image: "https://images.unsplash.com/photo-1586773860418-d3b9797d163a?auto=format&fit=crop&q=80&w=1200",
    gallery: [{ url: "https://images.unsplash.com/photo-1586773860418-d3b9797d163a?auto=format&fit=crop&q=80&w=1200", caption: "Fachada del Hospital" }],
    challenge: "",
    approach: "",
    specs: {
      location: "Villa María, Córdoba",
      year: "2014",
      surface: "25.000 m²",
      client: "Provincia de Córdoba",
      services: ["Construcción integral", "Arquitectura hospitalaria"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: false,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'viviendas-ypf-barrio-31',
    slug: 'viviendas-ypf-barrio-31',
    title: "Viviendas YPF Barrio 31",
    subtitle: "Integración Urbana y Vivienda Social",
    category: "VIVIENDA",
    role: "Ejecución e Infraestructura",
    status: "Finalizado",
    description: "Ejecución de 26 edificios y obras de infraestructura integral.",
    fullDescription: "Ejecución de 26 edificios de PB + 3 niveles con una totalidad de 1038 Unidades Funcionales de 2 y 3 dormitorios. Superficie Cubierta 92.000 m2. A partir del 01-feb-2020, también la coordinación de las obras de Infraestructura del Barrio (Red de agua, cloacas Media y Baja Tensión, ejecución de calles pavimentadas y veredas, A. Publico y parquización)",
    image: "https://images.unsplash.com/photo-1590059132213-f91590b121bc?auto=format&fit=crop&q=80&w=1200",
    gallery: [{ url: "https://images.unsplash.com/photo-1590059132213-f91590b121bc?auto=format&fit=crop&q=80&w=1200", caption: "Complejo habitacional" }],
    challenge: "",
    approach: "",
    specs: {
      location: "CABA, Argentina",
      year: "2020",
      surface: "92.000 m²",
      client: "YPF / GCBA",
      services: ["Ejecución de edificios", "Infraestructura urbana", "Parquización"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: false,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'aeropuerto-cordoba',
    slug: 'aeropuerto-internacional-cordoba',
    title: "Aeropuerto Internacional Córdoba",
    subtitle: "Infraestructura Aeroportuaria",
    category: "INFRAESTRUCTURA",
    role: "Ejecución de Obra",
    status: "Finalizado",
    description: "Expansión de terminal y ampliación de plataforma de aviones.",
    fullDescription: "La obra del Aeropuerto de Córdoba, posee un total de 34000 m2, distribuidos en 2 niveles principales, el de embarque en el nivel superior y el del área de llegadas en planta baja. Viaducto sobre elevado y ampliación plataforma de aviones.",
    image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80&w=1200",
    gallery: [{ url: "https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80&w=1200", caption: "Pista y terminal" }],
    challenge: "",
    approach: "",
    specs: {
      location: "Córdoba, Argentina",
      year: "2016",
      surface: "34.000 m²",
      client: "AA2000",
      services: ["Ejecución de terminal", "Viaducto sobre elevado", "Ampliación plataforma"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: false,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  }
];

const CACHE_KEY = 'agplus_projects_cache';

export const getLocalProjects = (): Project[] => {
  try {
    const stored = localStorage.getItem(CACHE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed.sort((a, b) => (a.order || 0) - (b.order || 0));
      }
    }
  } catch (e) {
    console.warn("Error reading local cache", e);
  }
  return [];
};

export const getProjects = async (forceRefresh = false): Promise<Project[]> => {
  try {
    const projectsCol = collection(db, 'projects');
    const snapshot = await getDocs(projectsCol);
    
    // Convert snapshot to array
    const dbProjects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
    
    // Create a map to ensure unique projects by ID
    const projectMap = new Map<string, Project>();
    
    // Start with initial projects (the ones we want to see)
    const initialIds = initialProjects.map(ip => ip.id);
    initialProjects.forEach((p, index) => {
      projectMap.set(p.id, { ...p, order: index, highlighted: true, visible: true });
    });
    
    // Process DB projects
    dbProjects.forEach(p => {
      if (initialIds.includes(p.id)) {
        // If it's one of the 6, merge with initial data but keep our forced flags and order
        const initial = projectMap.get(p.id)!;
        projectMap.set(p.id, { ...initial, ...p, highlighted: true, visible: true, order: initial.order });
      } else {
        // If it's a different project, we include it but it shouldn't be 'highlighted' for the home page
        // so it doesn't take the slots of the 6 main ones
        projectMap.set(p.id, { ...p, highlighted: false });
      }
    });
    
    // Final check for duplicates by Title (some DB projects might have different IDs but same title as initial)
    const finalProjects = Array.from(projectMap.values());
    const seenTitles = new Set<string>();
    const uniqueProjects: Project[] = [];
    
    // Sort so that our 6 core projects (order 0-5) are processed first
    finalProjects.sort((a, b) => (a.order || 0) - (b.order || 0)).forEach(p => {
      const normalizedTitle = p.title.toLowerCase().trim();
      if (!seenTitles.has(normalizedTitle) || initialIds.includes(p.id)) {
        uniqueProjects.push(p);
        seenTitles.add(normalizedTitle);
      }
    });
    
    return uniqueProjects.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'projects');
    return initialProjects.sort((a, b) => (a.order || 0) - (b.order || 0));
  }
};

export const saveProjectToDB = async (project: Project): Promise<boolean> => {
  try {
    const projectRef = doc(db, 'projects', project.id);
    await setDoc(projectRef, project, { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `projects/${project.id}`);
    return false;
  }
};

export const deleteProjectFromDB = async (id: string): Promise<boolean> => {
  try {
    const projectRef = doc(db, 'projects', id);
    await deleteDoc(projectRef);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
    return false;
  }
};
