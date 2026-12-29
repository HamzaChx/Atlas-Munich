// ============================================
// Atlas Munich – per-assistant outbound resources
//
// One list per assistant, shown on its landing page (/academic, /bureaucracy,
// /healthcare) and behind the "?" button of its chat. Zellija and the not-yet-live assistants
// carry no entry here, which is how DedicatedChat knows to skip the button.
// ============================================

import type { Icon as AppIcon } from "@phosphor-icons/react";

import {
  HouseIcon,
  BuildingsIcon,
  UsersThreeIcon,
  TagIcon,
  BankIcon,
  FileTextIcon,
  RadioIcon,
  BooksIcon,
  BookOpenIcon,
  MagnifyingGlassIcon,
  BookmarkSimpleIcon,
  ShieldIcon,
  ShieldCheckIcon,
  HospitalIcon,
  StethoscopeIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { ChatbotType } from "@/chatbot/types";

export interface AssistantResourceLink {
  name: string;
  /** Key under the `resourceLinks` message namespace. */
  labelKey: string;
  url: string;
  icon: AppIcon;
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
        icon: BuildingsIcon,
      },
      {
        name: "WG-Gesucht",
        labelKey: "wgGesucht",
        url: "https://www.wg-gesucht.de",
        icon: UsersThreeIcon,
      },
      {
        name: "Immowelt",
        labelKey: "immowelt",
        url: "https://www.immowelt.de",
        icon: HouseIcon,
      },
      {
        name: "Kleinanzeigen",
        labelKey: "kleinanzeigen",
        url: "https://www.kleinanzeigen.de",
        icon: TagIcon,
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
        icon: BuildingsIcon,
      },
      {
        name: "Servicestelle für Zuwanderung",
        labelKey: "immigration",
        url: "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/",
        icon: FileTextIcon,
      },
      {
        name: "BAMF",
        labelKey: "bamf",
        url: "https://www.bamf.de",
        icon: BankIcon,
      },
      {
        name: "Rundfunkbeitrag",
        labelKey: "rundfunk",
        url: "https://www.rundfunkbeitrag.de",
        icon: RadioIcon,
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
        icon: BooksIcon,
      },
      {
        name: "LMU Library",
        labelKey: "library",
        url: "https://www.ub.lmu.de/de/",
        icon: BookOpenIcon,
      },
      {
        name: "Google Scholar",
        labelKey: "scholar",
        url: "https://scholar.google.com",
        icon: MagnifyingGlassIcon,
      },
      {
        name: "Zotero",
        labelKey: "zotero",
        url: "https://www.zotero.org",
        icon: BookmarkSimpleIcon,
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
        icon: ShieldIcon,
      },
      {
        name: "AOK Bayern",
        labelKey: "aok",
        url: "https://www.aok.de/pk/bayern/",
        icon: ShieldCheckIcon,
      },
      {
        name: "Klinikum rechts der Isar",
        labelKey: "tumHospital",
        url: "https://www.mri.tum.de",
        icon: HospitalIcon,
      },
      {
        name: "LMU Klinikum",
        labelKey: "lmuHospital",
        url: "https://www.lmu-klinikum.de",
        icon: StethoscopeIcon,
      },
    ],
  },
};

export function resourcesFor(chatbot: ChatbotType): AssistantResources | undefined {
  return (ASSISTANT_RESOURCES as Partial<Record<ChatbotType, AssistantResources>>)[chatbot];
}
