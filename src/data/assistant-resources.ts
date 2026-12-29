// ============================================
// Atlas Munich – per-assistant outbound resources
//
// One list per assistant, shown on its landing page (/academic, /bureaucracy,
// /healthcare) and behind the "?" button of its chat. Zellija and the not-yet-live assistants
// carry no entry here, which is how DedicatedChat knows to skip the button.
// ============================================

import type { LucideIcon } from "lucide-react";
import {
  HomeIcon,
  Building2,
  Users,
  Tag,
  Landmark,
  FileText,
  Radio,
  Library,
  BookOpen,
  Search,
  BookMarked,
  Shield,
  ShieldCheck,
  Hospital,
  Stethoscope,
} from "lucide-react";
import type { ChatbotType } from "@/chatbot/types";

export interface AssistantResourceLink {
  name: string;
  /** Key under the `resourceLinks` message namespace. */
  labelKey: string;
  url: string;
  icon: LucideIcon;
}

export interface AssistantResources {
  /** Translation namespace holding this assistant's `intro` and `<linksKey>.{title,subtitle}` copy. */
  namespace: "housing" | "bureaucracy" | "academic" | "healthcare";
  /** Sub-key under that namespace for this link list's heading. */
  linksKey: "platforms" | "authorities" | "resources";
  links: AssistantResourceLink[];
}

/** The specialists that have somewhere official to point to. */
export type ResourcefulChatbot = "riad" | "dalilah" | "ilham" | "loubna";

export const ASSISTANT_RESOURCES: Record<ResourcefulChatbot, AssistantResources> = {
  riad: {
    namespace: "housing",
    linksKey: "platforms",
    links: [
      {
        name: "ImmobilienScout24",
        labelKey: "scout24",
        url: "https://www.immobilienscout24.de",
        icon: Building2,
      },
      {
        name: "WG-Gesucht",
        labelKey: "wgGesucht",
        url: "https://www.wg-gesucht.de",
        icon: Users,
      },
      {
        name: "Immowelt",
        labelKey: "immowelt",
        url: "https://www.immowelt.de",
        icon: HomeIcon,
      },
      {
        name: "Kleinanzeigen",
        labelKey: "kleinanzeigen",
        url: "https://www.kleinanzeigen.de",
        icon: Tag,
      },
    ],
  },
  dalilah: {
    namespace: "bureaucracy",
    linksKey: "authorities",
    links: [
      {
        name: "Bürgerbüro (KVR)",
        labelKey: "buergerbuero",
        url: "https://stadt.muenchen.de/service/info/wohnsitzanmeldung/1063475/n0/",
        icon: Building2,
      },
      {
        name: "Servicestelle für Zuwanderung",
        labelKey: "immigration",
        url: "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/",
        icon: FileText,
      },
      {
        name: "BAMF",
        labelKey: "bamf",
        url: "https://www.bamf.de",
        icon: Landmark,
      },
      {
        name: "Rundfunkbeitrag",
        labelKey: "rundfunk",
        url: "https://www.rundfunkbeitrag.de",
        icon: Radio,
      },
    ],
  },
  ilham: {
    namespace: "academic",
    linksKey: "resources",
    links: [
      {
        name: "TUM Library",
        labelKey: "library",
        url: "https://www.ub.tum.de",
        icon: Library,
      },
      {
        name: "LMU Library",
        labelKey: "library",
        url: "https://www.ub.lmu.de/de/",
        icon: BookOpen,
      },
      {
        name: "Google Scholar",
        labelKey: "scholar",
        url: "https://scholar.google.com",
        icon: Search,
      },
      {
        name: "Zotero",
        labelKey: "zotero",
        url: "https://www.zotero.org",
        icon: BookMarked,
      },
    ],
  },
  loubna: {
    namespace: "healthcare",
    linksKey: "resources",
    links: [
      {
        name: "Techniker Krankenkasse",
        labelKey: "tk",
        url: "https://www.tk.de/en",
        icon: Shield,
      },
      {
        name: "AOK Bayern",
        labelKey: "aok",
        url: "https://www.aok.de/pk/bayern/",
        icon: ShieldCheck,
      },
      {
        name: "Klinikum rechts der Isar",
        labelKey: "tumHospital",
        url: "https://www.mri.tum.de",
        icon: Hospital,
      },
      {
        name: "LMU Klinikum",
        labelKey: "lmuHospital",
        url: "https://www.lmu-klinikum.de",
        icon: Stethoscope,
      },
    ],
  },
};

export function resourcesFor(chatbot: ChatbotType): AssistantResources | undefined {
  return (ASSISTANT_RESOURCES as Partial<Record<ChatbotType, AssistantResources>>)[chatbot];
}
