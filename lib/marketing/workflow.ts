import {
  Lightbulb,
  ClipboardList,
  PenTool,
  Palette,
  Megaphone,
  Workflow as WorkflowIcon,
  BarChart3,
} from "lucide-react";
import type { WorkflowStep } from "./types";

export const workflow: WorkflowStep[] = [
  {
    id: "idea",
    order: 1,
    title: "Idea",
    description:
      "Todo parte de una pregunta estratégica: qué necesita comunicar la empresa y a quién.",
    icon: Lightbulb,
  },
  {
    id: "planeacion",
    order: 2,
    title: "Planeación",
    description:
      "Definimos objetivos, audiencia, calendario y los recursos que va a necesitar cada iniciativa.",
    icon: ClipboardList,
  },
  {
    id: "contenido",
    order: 3,
    title: "Contenido",
    description:
      "Escribimos el mensaje: guiones, copys y narrativas que sostienen cada campaña.",
    icon: PenTool,
  },
  {
    id: "diseno",
    order: 4,
    title: "Diseño",
    description:
      "Traducimos la estrategia en piezas visuales consistentes con la identidad de marca.",
    icon: Palette,
  },
  {
    id: "publicidad",
    order: 5,
    title: "Publicidad",
    description:
      "Llevamos las piezas a los medios correctos, con la inversión y segmentación adecuadas.",
    icon: Megaphone,
  },
  {
    id: "automatizacion",
    order: 6,
    title: "Automatización",
    description:
      "Conectamos flujos, CRM y disparadores para que nada dependa de trabajo manual repetitivo.",
    icon: WorkflowIcon,
  },
  {
    id: "resultados",
    order: 7,
    title: "Resultados",
    description:
      "Medimos, aprendemos y retroalimentamos la siguiente idea con datos reales.",
    icon: BarChart3,
  },
];
