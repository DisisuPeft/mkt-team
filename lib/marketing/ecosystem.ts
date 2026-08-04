import {
  Fingerprint,
  FileText,
  Palette,
  Users,
  Target,
  Workflow,
  Video,
  LineChart,
  CalendarDays,
} from "lucide-react";
import type { EcosystemNode } from "./types";

export const ecosystem: EcosystemNode[] = [
  {
    id: "branding",
    label: "Branding",
    description: "Construye y cuida la identidad que representa a la empresa en cada punto de contacto.",
    icon: Fingerprint,
  },
  {
    id: "contenido",
    label: "Contenido",
    description: "Define el mensaje y la narrativa que conecta con cada audiencia.",
    icon: FileText,
  },
  {
    id: "diseno",
    label: "Diseño",
    description: "Da forma visual a la estrategia, desde piezas digitales hasta materiales físicos.",
    icon: Palette,
  },
  {
    id: "crm",
    label: "CRM",
    description: "Administra la relación con cada lead y cliente a lo largo de su recorrido.",
    icon: Users,
  },
  {
    id: "ads",
    label: "Ads",
    description: "Gestiona la inversión publicitaria en cada plataforma para maximizar el retorno.",
    icon: Target,
  },
  {
    id: "automatizacion",
    label: "Automatización",
    description: "Conecta herramientas y datos para que los procesos fluyan sin fricción.",
    icon: Workflow,
  },
  {
    id: "video",
    label: "Video",
    description: "Produce contenido audiovisual que da vida a cada campaña.",
    icon: Video,
  },
  {
    id: "analitica",
    label: "Analítica",
    description: "Traduce datos en decisiones para cada área del ecosistema.",
    icon: LineChart,
  },
  {
    id: "eventos",
    label: "Eventos",
    description: "Diseña experiencias presenciales y virtuales que refuerzan la marca.",
    icon: CalendarDays,
  },
];
