import { Megaphone, UserPlus, LayoutTemplate, Workflow, Video, Fingerprint } from "lucide-react";
import type { ImpactMetric } from "./types";

/** Cifras de ejemplo — sustituir por datos reales del departamento. */
export const impact: ImpactMetric[] = [
  { id: "campanias", label: "Campañas activas", value: 32, icon: Megaphone },
  { id: "leads", label: "Leads generados", value: 8400, suffix: "+", icon: UserPlus },
  { id: "landings", label: "Landing pages", value: 54, icon: LayoutTemplate },
  { id: "automatizaciones", label: "Automatizaciones", value: 21, icon: Workflow },
  { id: "videos", label: "Videos producidos", value: 96, icon: Video },
  { id: "marcas", label: "Marcas atendidas", value: 6, icon: Fingerprint },
];
