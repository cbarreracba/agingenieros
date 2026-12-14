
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
  challenge?: string;
  approach?: string;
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
  isActualidad: boolean;
  isInstitutionalHito?: boolean;
  visible: boolean;
  deleted?: boolean;
  order?: number;
  createdAt: string;
  updatedAt?: string;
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
const PALACIO_LOCAL_WEBP = '/assets/images/palacio-libertad-1200.webp';
const PROJECT_LOCAL_FALLBACKS: Array<{ match: RegExp; path: string }> = [
  { match: /palacio|cck/i, path: PALACIO_LOCAL_WEBP },
  { match: /colon|colón/i, path: '/assets/images/projects/teatro-colon.webp' },
  { match: /city/i, path: '/assets/images/projects/city-center.webp' },
  { match: /pasteur/i, path: '/assets/images/projects/hospital-pasteur.webp' },
  { match: /viviendas|ypf|barrio/i, path: '/assets/images/projects/viviendas-ypf.webp' },
  { match: /aeropuerto/i, path: '/assets/images/projects/aeropuerto-cordoba.webp' },
  { match: /sidersa/i, path: '/assets/images/projects/sidersa.webp' },
  { match: /epet/i, path: '/assets/images/projects/epet-23.webp' },
];

function getLocalFallbackForProject(project: Project): string {
  const key = `${project.id} ${project.slug} ${project.title}`;
  const found = PROJECT_LOCAL_FALLBACKS.find(entry => entry.match.test(key));
  return found ? found.path : '/assets/images/projects/obra-infraestructura.webp';
}

export const sanitizeProjectImages = (project: Project): Project => {
  const isPalacio = /palacio|cck/i.test(`${project.id} ${project.slug} ${project.title}`);
  const localFallback = getLocalFallbackForProject(project);

  const sanitizeUrl = (url?: string): string => {
    if (!url) return '';
    if (url.startsWith('data:image/')) {
      return isPalacio ? PALACIO_LOCAL_WEBP : url;
    }
    if (url.includes('images.unsplash.com')) {
      return localFallback;
    }
    return url;
  };

  return {
    ...project,
    image: sanitizeUrl(project.image),
    gallery: Array.isArray(project.gallery)
      ? project.gallery.map(item => ({
          ...item,
          url: sanitizeUrl(item.url),
        }))
      : [],
  };
};

export const getOptimizedImage = (url: string, width: number = 1200) => {
  if (!url) return '';
  if (url.includes('palacio-libertad-')) {
    const targetW = width <= 640 ? 640 : width <= 960 ? 960 : 1200;
    return `/assets/images/palacio-libertad-${targetW}.webp`;
  }
  if (url.includes('googleusercontent.com') && !url.includes('=')) {
    return `${url}=w${width}-q85-rw`;
  }
  if (url.includes('images.unsplash.com')) {
    if (/[?&]w=\d+/.test(url)) {
      return url.replace(/([?&]w=)\d+/, `$1${width}`);
    }
    return `${url}${url.includes('?') ? '&' : '?'}w=${width}`;
  }
  return url;
};

export const generateSrcSet = (url: string) => {
  if (!url) return undefined;
  if (url.includes('palacio-libertad-')) {
    return [640, 960, 1200]
      .map(w => `/assets/images/palacio-libertad-${w}.webp ${w}w`)
      .join(', ');
  }
  if (url.includes('googleusercontent.com') && !url.includes('=')) {
    const widths = [640, 750, 828, 1080, 1200, 1920];
    return widths.map(w => `${url}=w${w}-q85-rw ${w}w`).join(', ');
  }
  if (url.includes('images.unsplash.com')) {
    return [480, 800, 1200]
      .map(w => `${getOptimizedImage(url, w)} ${w}w`)
      .join(', ');
  }
  return undefined;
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
    image: PALACIO_LOCAL_WEBP,
    gallery: [{ url: PALACIO_LOCAL_WEBP, caption: "Vista exterior - Palacio Libertad" }],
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
    isActualidad: false,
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
    image: "/assets/images/projects/teatro-colon.webp",
    gallery: [{ url: "/assets/images/projects/teatro-colon.webp", caption: "Interior del Teatro Colón" }],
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
    isActualidad: false,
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
    image: "/assets/images/projects/city-center.webp",
    gallery: [{ url: "/assets/images/projects/city-center.webp", caption: "Vista del complejo" }],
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
    isActualidad: false,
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
    image: "/assets/images/projects/hospital-pasteur.webp",
    gallery: [{ url: "/assets/images/projects/hospital-pasteur.webp", caption: "Fachada del Hospital" }],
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
    isActualidad: false,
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
    image: "/assets/images/projects/viviendas-ypf.webp",
    gallery: [{ url: "/assets/images/projects/viviendas-ypf.webp", caption: "Complejo habitacional" }],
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
    isActualidad: false,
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
    image: "/assets/images/projects/aeropuerto-cordoba.webp",
    gallery: [{ url: "/assets/images/projects/aeropuerto-cordoba.webp", caption: "Pista y terminal" }],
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
    isActualidad: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'u11-neuquen-etapa1',
    slug: 'unidad-detencion-11-etapa-1',
    title: "Unidad De Detención N° 11 - Etapa 1",
    subtitle: "Centenario, Neuquén",
    category: "INFRAESTRUCTURA",
    role: "Gerenciamiento de Obra",
    status: "En ejecución",
    description: "Gerenciamiento para la Empresa DINALE SA de la Unidad De Detención N° 11 Etapa 1.",
    fullDescription: "El proyecto consistió en la incorporación a los hechos existentes de un pabellón de máxima seguridad, 4 garitas de vigilancia, muralla y cercos perimetrales de seguridad. El nuevo pabellón se sumó al sector de máxima seguridad de la unidad ampliando con sus murallas y sus cercos. Se amplió el anillo de circulación perimetral, que será utilizada por vehículos de traslado de detenidos, visitas, y vehículos de servicios, incorporando el nuevo pabellón.",
    image: "/assets/images/projects/obra-infraestructura.webp",
    gallery: [],
    challenge: "",
    approach: "",
    specs: {
      location: "Centenario, Neuquén",
      year: "2024",
      surface: "N/A",
      client: "DINALE SA",
      services: ["Gerenciamiento de obra", "Control de gestión", "Seguridad perimetral"]
    },
    highlighted: true,
    isActualidad: true,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'u11-neuquen-etapa2',
    slug: 'unidad-detencion-11-etapa-2',
    title: "Unidad De Detención N° 11 - Etapa 2",
    subtitle: "Centenario, Neuquén",
    category: "INFRAESTRUCTURA",
    role: "Gerenciamiento de Obra",
    status: "En ejecución",
    description: "Gerenciamiento para la Empresa DINALE SA de la Unidad De Detención N° 11 Etapa 2.",
    fullDescription: "El proyecto consiste en la incorporación a los hechos existentes de un pabellón de máxima seguridad, 2 garitas de vigilancia, muralla y cercos perimetrales de seguridad. El nuevo pabellón se sumará al sector de máxima seguridad de la unidad ampliando con sus murallas y sus cercos, pero el ingreso al mismo será a través del actual ingreso a la U11. Se ampliará el anillo de circulación perimetral, que será utilizada por vehículos de traslado de detenidos, visitas, y vehículos de servicios, incorporando el nuevo pabellón.",
    image: "/assets/images/projects/obra-infraestructura.webp",
    gallery: [],
    challenge: "",
    approach: "",
    specs: {
      location: "Centenario, Neuquén",
      year: "2024",
      surface: "N/A",
      client: "DINALE SA",
      services: ["Gerenciamiento de obra", "Gestión de infraestructura", "Sistemas de seguridad"]
    },
    highlighted: true,
    isActualidad: true,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'sidersa-san-nicolas',
    slug: 'aceria-sidersa-sde',
    title: "Acería SIDERSA SDE",
    subtitle: "San Nicolás, Buenos Aires",
    category: "INDUSTRIAL",
    role: "Consultoría y Control de Gestión",
    status: "En ejecución",
    description: "Servicio de Consultoría y Control de Gestión de Obra para la empresa CINTER.",
    fullDescription: "Servicio de Consultoría y Control de Gestión de Obra en la Obra que Cinter construye para SIDERSA en San Nicolás en lo que será la primera acería integral nueva en Argentina en 50 años, con una capacidad de 360,000 toneladas, enfocada en la producción sustentable de acero. Se proyecta como una de las plantas más modernas del mundo para la producción de \"acero verde\".",
    image: "/assets/images/projects/sidersa.webp",
    gallery: [],
    challenge: "",
    approach: "",
    specs: {
      location: "San Nicolás, Buenos Aires",
      year: "2024",
      surface: "Capacidad 360.000 tn",
      client: "CINTER / SIDERSA",
      services: ["Consultoría técnica", "Control de gestión", "Auditoría de obra"]
    },
    highlighted: true,
    isActualidad: true,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'epet-23-anelo',
    slug: 'escuela-epet-23-anelo',
    title: "Escuela E.P.E.T N° 23",
    subtitle: "Añelo, Neuquén",
    category: "EDUCACIÓN",
    role: "Gerenciamiento de Obra",
    status: "En ejecución",
    description: "Gerenciamiento para la empresa DINALE SA del nuevo edificio escolar.",
    fullDescription: "El edificio contará para el área pedagógica con 10 aulas, 1 aula de representación gráfica, 1 multipropósito, 19 talleres, biblioteca, y 1 laboratorio de física, química y biología; también SUM, áreas de gestión, apoyo y extensión, de servicios, y otros sectores de circulación y accesos, eventuales y exterior, en aproximadamente 4000 m2 de superficie.",
    image: "/assets/images/projects/epet-23.webp",
    gallery: [],
    challenge: "",
    approach: "",
    specs: {
      location: "Añelo, Neuquén",
      year: "2024",
      surface: "4.000 m²",
      client: "DINALE SA",
      services: ["Gerenciamiento integral", "Planificación técnica", "Control de obra"]
    },
    highlighted: true,
    isActualidad: true,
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
        return parsed.filter(p => !p.deleted).map(sanitizeProjectImages).sort((a, b) => (a.order || 0) - (b.order || 0));
      }
    }
  } catch (e) {
    console.warn("Error reading local cache", e);
  }
  return [];
};

const sortProjects = (list: Project[]): Project[] =>
  [...list].sort((a, b) => {
    // Actualidad projects first, then by order
    if (a.isActualidad && !b.isActualidad) return -1;
    if (!a.isActualidad && b.isActualidad) return 1;
    return (a.order || 0) - (b.order || 0);
  });

export const getProjects = async (forceRefresh = false): Promise<Project[]> => {
  try {
    const [{ db }, { collection, getDocs }] = await Promise.all([
      import('../firebase-db'),
      import('firebase/firestore'),
    ]);
    const projectsCol = collection(db, 'projects');
    const snapshot = await getDocs(projectsCol);
    
    // Convert snapshot to array
    const dbProjects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
    
    // Merge logic: Start with initial projects, override with DB versions
    const projectMap = new Map<string, Project>();
    
    // 1. Populate with fallback projects
    initialProjects.forEach(p => projectMap.set(p.id, p));
    
    // 2. Override/Add with database projects
    dbProjects.forEach(p => projectMap.set(p.id, p));
    
    // 3. Convert back to array and filter out deleted ones
    const allProjects = Array.from(projectMap.values()).filter(p => !p.deleted).map(sanitizeProjectImages);
    
    return sortProjects(allProjects);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'projects');
    return sortProjects(initialProjects.filter(p => !p.deleted).map(sanitizeProjectImages));
  }
};

export const saveProjectToDB = async (project: Project): Promise<boolean> => {
  try {
    const [{ db }, { doc, setDoc }] = await Promise.all([
      import('../firebase-db'),
      import('firebase/firestore'),
    ]);
    const projectRef = doc(db, 'projects', project.id);
    await setDoc(projectRef, project, { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `projects/${project.id}`);
    return false;
  }
};

export const deleteProjectFromDB = async (project: Project): Promise<boolean> => {
  try {
    const [{ db, storage }, { doc, setDoc, deleteDoc }, { ref, deleteObject }] = await Promise.all([
      import('../firebase'),
      import('firebase/firestore'),
      import('firebase/storage'),
    ]);
    // 1. If it's a demo project (in initialProjects), we must mark it as deleted in DB
    // so it doesn't "respawn" from the hardcoded array.
    const isDemo = initialProjects.some(p => p.id === project.id);

    // 2. Delete images from Storage if they belong to Firebase Storage
    if (project.image && project.image.includes('firebasestorage')) {
      try {
        const imageRef = ref(storage, project.image);
        await deleteObject(imageRef);
      } catch (e) {
        console.warn("Could not delete main image from storage", e);
      }
    }
    
    if (project.gallery && project.gallery.length > 0) {
      for (const img of project.gallery) {
        if (img.url.includes('firebasestorage')) {
          try {
            const galleryRef = ref(storage, img.url);
            await deleteObject(galleryRef);
          } catch (e) {
            console.warn("Could not delete gallery image from storage", e);
          }
        }
      }
    }

    const projectRef = doc(db, 'projects', project.id);
    
    if (isDemo) {
      // For demo projects, we keep a "tombstone" in Firestore to keep it deleted
      await setDoc(projectRef, { ...project, deleted: true, visible: false }, { merge: true });
    } else {
      // For real projects, we can just delete the document
      await deleteDoc(projectRef);
    }
    
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${project.id}`);
    return false;
  }
};
