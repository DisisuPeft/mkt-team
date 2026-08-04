import type { LucideIcon } from "lucide-react";

export interface WorkflowStep {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface EcosystemNode {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  quote: string;
  photo: string;
}

export interface Capability {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
}

export interface Brand {
  id: string;
  name: string;
}

export interface MethodologyStep {
  id: string;
  order: number;
  title: string;
  description: string;
}