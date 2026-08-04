import type { MethodologyStep } from "./types";

export const methodology: MethodologyStep[] = [
  {
    id: "brief",
    order: 1,
    title: "Brief",
    description: "El área solicitante comparte el objetivo de negocio detrás de la campaña.",
  },
  {
    id: "research",
    order: 2,
    title: "Research",
    description: "Analizamos audiencia, competencia y contexto antes de proponer nada.",
  },
  {
    id: "estrategia",
    order: 3,
    title: "Estrategia",
    description: "Definimos el enfoque, los canales y los indicadores que van a validar el éxito.",
  },
  {
    id: "creativo",
    order: 4,
    title: "Creativo",
    description: "Contenido, diseño y video se articulan en una sola narrativa de campaña.",
  },
  {
    id: "produccion",
    order: 5,
    title: "Producción",
    description: "Se construyen las piezas finales: landing, anuncios, materiales, automatizaciones.",
  },
  {
    id: "lanzamiento",
    order: 6,
    title: "Lanzamiento",
    description: "La campaña sale a producción con monitoreo activo desde el primer día.",
  },
  {
    id: "optimizacion",
    order: 7,
    title: "Optimización",
    description: "Los datos reales ajustan segmentación, mensaje e inversión sobre la marcha.",
  },
];
