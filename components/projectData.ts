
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
    id: 'aeropuerto-cba',
    slug: 'aeropuerto-cordoba-expansion',
    title: "Aeropuerto de Córdoba",
    subtitle: "Gestión integral en terminales activas",
    category: "INFRAESTRUCTURA",
    role: "Ejecución y Coordinación",
    status: "Finalizado",
    description: "Expansión y modernización integral de terminales y pistas para tráfico internacional.",
    fullDescription: "Proyecto de infraestructura aeroportuaria desarrollado en un contexto de alta exigencia técnica y operativa, donde AG+ participó en la ejecución y coordinación, asegurando la operatividad continua de la terminal durante las obras.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEIS1wW17sSYJOIGyCmckUPv5xy76LSF2lvpdv_C4SjxU50jEdQFXg-JtjZTTdKde3OiIIAhmp2HrSvkKwp2jQr0SBJfbFjO1hldHbKfV8ByouAFoL3ZQdTc5_9UYVsZdKdRUiSvJqViLqjHxJiI8VrLSW1coJeD-Qi70uGgf_7lAIyk7ZWg9TGwXZqiLJMRCsU_4FavKR-J2hbWgl8A92_brhWrGfMGhAvod7uBBfJR66SeQl4_ekp46vu1hoNipZnpWlhqEhbTA",
    gallery: [
      { url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEIS1wW17sSYJOIGyCmckUPv5xy76LSF2lvpdv_C4SjxU50jEdQFXg-JtjZTTdKde3OiIIAhmp2HrSvkKwp2jQr0SBJfbFjO1hldHbKfV8ByouAFoL3ZQdTc5_9UYVsZdKdRUiSvJqViLqjHxJiI8VrLSW1coJeD-Qi70uGgf_7lAIyk7ZWg9TGwXZqiLJMRCsU_4FavKR-J2hbWgl8A92_brhWrGfMGhAvod7uBBfJR66SeQl4_ekp46vu1hoNipZnpWlhqEhbTA", caption: "Terminal de pasajeros - Vista exterior" }
    ],
    challenge: "La principal complejidad radicó en la ejecución de obras estructurales y de pavimentación sin interrumpir el flujo de pasajeros ni las operaciones aéreas, cumpliendo normativas internacionales de seguridad (OACI).",
    approach: "Se implementó una planificación por fases estrictas con ventanas de trabajo nocturnas y un sistema de gestión de seguridad operacional integrado al plan de obra.",
    specs: {
      location: "Córdoba, Argentina",
      year: "2005",
      surface: "22.000 m²",
      client: "AA2000",
      services: ["Gerenciamiento de obra", "Ingeniería de detalle", "Coordinación de gremios"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: true,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'palacio-libertad',
    slug: 'palacio-libertad-restauracion',
    title: "Palacio de la Libertad",
    subtitle: "Puesta en valor patrimonial",
    category: "PATRIMONIO",
    role: "Dirección Técnica",
    status: "Finalizado",
    description: "Restauración estructural de edificio histórico.",
    fullDescription: "Intervención de alto valor patrimonial en uno de los edificios más emblemáticos del país, combinando técnicas de restauración tradicional con refuerzos estructurales modernos.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGcoLbIKbFOUYwuHkJgiPK9UM3REsGcilFvujSV1DLOGJWIdSL1jU4csAt8AodNXOAVoeCheuHKBPPdFglhTuG9edEj1EQAlPsu-5msnbCU9s3wWUKoozZVz9tUyi-RdyaiqbSLD7cZywSvQwZ19t4M4x_OwDKGaKbGHFNIalE5gL-5beScHLqPQE75_vrMlhgb1Y76Z-AkeYwXtAd4dKFAGyflRxXiLsgcMl_3L75eWY-jyjrCBP4PtmEvfTKEbsMtpWr43hftU0",
    gallery: [{ url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGcoLbIKbFOUYwuHkJgiPK9UM3REsGcilFvujSV1DLOGJWIdSL1jU4csAt8AodNXOAVoeCheuHKBPPdFglhTuG9edEj1EQAlPsu-5msnbCU9s3wWUKoozZVz9tUyi-RdyaiqbSLD7cZywSvQwZ19t4M4x_OwDKGaKbGHFNIalE5gL-5beScHLqPQE75_vrMlhgb1Y76Z-AkeYwXtAd4dKFAGyflRxXiLsgcMl_3L75eWY-jyjrCBP4PtmEvfTKEbsMtpWr43hftU0", caption: "Fachada restaurada" }],
    challenge: "Restaurar fachadas y cúpulas centenarias con patologías avanzadas, requiriendo mano de obra artesanal especializada y logística compleja en zona urbana densa.",
    approach: "Gestión meticulosa de especialistas en restauración, documentación exhaustiva de cada intervención y control de calidad riguroso sobre materiales históricos.",
    specs: {
      location: "CABA, Argentina",
      year: "2015",
      surface: "N/A",
      client: "Estado Nacional",
      services: ["Dirección de obra", "Consultoría técnica", "Preservación patrimonial"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: true,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'cck',
    slug: 'cck-centro-cultural',
    title: "Centro Cultural Kirchner",
    subtitle: "Ingeniería acústica y estructural",
    category: "CULTURA",
    role: "Consultoría",
    status: "Finalizado",
    description: "Revalorización del ex Palacio de Correos.",
    fullDescription: "Transformación de un edificio histórico en un centro cultural de vanguardia, integrando tecnología acústica y escénica de nivel mundial dentro de una cáscara patrimonial.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUMc1pRXS8mqxeGv8Sk3pe-enpVkKEvvBFCVA3EMrQOF-ThzA9nyJOa7wajoAfz6iffGN7IJTYbEU9Mv1EQahwkq_V_TWtzoSaQ3WupKllTo6be7Jm6kNVmObBn0sT86PuejImQDMC8MoY3CgXoqzdP2GhXuLCBJ0q_5e-SZVu8rPrG3xFKoFva5wKp4e9uscXMGc_4iI6SqYRcfZlMUNoBfXXrcz63Ze5aWTFp334fuTdovY430J2BaIy9sp9LJzvWtd4be3hejY",
    gallery: [{ url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUMc1pRXS8mqxeGv8Sk3pe-enpVkKEvvBFCVA3EMrQOF-ThzA9nyJOa7wajoAfz6iffGN7IJTYbEU9Mv1EQahwkq_V_TWtzoSaQ3WupKllTo6be7Jm6kNVmObBn0sT86PuejImQDMC8MoY3CgXoqzdP2GhXuLCBJ0q_5e-SZVu8rPrG3xFKoFva5wKp4e9uscXMGc_4iI6SqYRcfZlMUNoBfXXrcz63Ze5aWTFp334fuTdovY430J2BaIy9sp9LJzvWtd4be3hejY", caption: "Sala sinfónica 'La Ballena Azul'" }],
    challenge: "La inserción de la 'Ballena Azul' (sala sinfónica) dentro de la estructura existente supuso un desafío de ingeniería estructural y acústica sin precedentes en la región.",
    approach: "Coordinación técnica multidisciplinaria, modelado BIM para detección de interferencias y supervisión de montajes de gran porte.",
    specs: {
      location: "CABA, Argentina",
      year: "2015",
      surface: "110.000 m²",
      client: "Ministerio de Planificación",
      services: ["Consultoría de ingeniería", "Control de gestión"]
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: true,
    highlightedConstruccion: true,
    confidential: false,
    visible: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'bcra-leed',
    slug: 'bcra-edificio-leed',
    title: "Nuevo edificio BCRA",
    subtitle: "Certificación LEED Gold",
    category: "CORPORATIVO",
    role: "Consultoría LEED",
    status: "En curso",
    description: "Sede central con certificación LEED Gold.",
    fullDescription: "Proyecto confidencial de oficinas corporativas de alto standard, diseñado bajo normas de sustentabilidad LEED Gold, priorizando la eficiencia energética y el confort del usuario.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxjyGeHQLWx1NB5Z4ALpn9JvI56b4ctXVcS_eA_DFUCFN0N-CeUXKZO0eji4AveE8LGkusHezJiTi7OGYdh4on5I6wKHwF4i971xEwVn27yYrdHbxstWwlsgDJar6KbKBg1QQoK0HS5EIR3Qv9PKyNLtqa8wuYgFAowufWNCZZN951Q705k3KTx-Zg-u3vEcTqQciofvKlMARGxZlcAHMjiWZICUdOt2fhjKKvo5jNCPMFuTWm2_q6Bvdv7NfbqwTxvQ70hvmLryc",
    gallery: [{ url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxjyGeHQLWx1NB5Z4ALpn9JvI56b4ctXVcS_eA_DFUCFN0N-CeUXKZO0eji4AveE8LGkusHezJiTi7OGYdh4on5I6wKHwF4i971xEwVn27yYrdHbxstWwlsgDJar6KbKBg1QQoK0HS5EIR3Qv9PKyNLtqa8wuYgFAowufWNCZZN951Q705k3KTx-Zg-u3vEcTqQciofvKlMARGxZlcAHMjiWZICUdOt2fhjKKvo5jNCPMFuTWm2_q6Bvdv7NfbqwTxvQ70hvmLryc", caption: "Render del nuevo edificio" }],
    challenge: "Lograr los créditos necesarios para la certificación Gold manteniendo el presupuesto original y la funcionalidad operativa del banco.",
    approach: "Consultoría específica en sustentabilidad, modelado energético y control de materiales y procesos constructivos sustentables.",
    specs: {
      location: "CABA, Argentina",
      year: "2023",
      surface: "Confidencial",
      client: "BCRA",
      services: ["Consultoría LEED", "Ingeniería de valor"],
    },
    highlighted: true,
    highlightedGerenciamiento: true,
    highlightedDesarrollos: true,
    highlightedConstruccion: true,
    confidential: true,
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
    
    const projects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
    return projects.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'projects');
    return [];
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
