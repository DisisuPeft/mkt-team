import {
  LayoutTemplate,
  Facebook,
  Search,
  Users,
  Fingerprint,
  Video,
  Sparkles,
  Camera,
  CalendarDays,
  PenTool,
  Workflow,
  Bot,
  LayoutDashboard,
} from "lucide-react";
import type { Capability } from "./types";

export const capabilities: Capability[] = [
  { id: "landing-pages", label: "Landing Pages", icon: LayoutTemplate },
  { id: "meta-ads", label: "Meta Ads", icon: Facebook },
  { id: "google-ads", label: "Google Ads", icon: Search },
  { id: "crm", label: "CRM", icon: Users },
  { id: "branding", label: "Branding", icon: Fingerprint },
  { id: "video", label: "Video", icon: Video },
  { id: "motion", label: "Motion", icon: Sparkles },
  { id: "fotografia", label: "Fotografía", icon: Camera },
  { id: "eventos", label: "Eventos", icon: CalendarDays },
  { id: "copywriting", label: "Copywriting", icon: PenTool },
  { id: "automatizacion", label: "Automatización", icon: Workflow },
  { id: "ia", label: "IA", icon: Bot },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
];
