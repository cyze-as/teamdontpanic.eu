export type ThemeId = 'synergy' | 'win95' | 'raw';

// Change this single constant to swap the default Brand Identity™ theme.
export const DEFAULT_THEME: ThemeId = 'synergy';

export const ALLOWED_THEMES: readonly ThemeId[] = ['synergy', 'win95', 'raw'] as const;

export const THEME_STORAGE_KEY = 'tdp-theme';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  tagline: string;
  consoleInvoiceNote: string;
}

export interface CrapAsset {
  id: string;
  src: string;
  alt: string;
  badge: string;
  title: string;
  caption: string;
  promptNote: string;
}

export const SITE_CONFIG = {
  brandName: "Team Don't Panic",
  domain: 'teamdontpanic.eu',
  vioroHomeUrl: 'https://vioro.io/?utm_source=teamdontpanic&utm_medium=demo&utm_campaign=vibe-ops',
  // TODO: replace with live Vioro public security report URL for teamdontpanic.eu once onboarded
  vioroReportUrl: 'https://vioro.io/?utm_source=teamdontpanic&utm_medium=banner&utm_campaign=vibe-ops',
  repoUrl: 'https://github.com/cyze-as/teamdontpanic.eu',
  themes: [
    {
      id: 'synergy',
      label: 'Enterprise AI Synergy™',
      tagline: 'Dark-mode pitch deck that slowly loses containment.',
      consoleInvoiceNote: 'Switched to Enterprise AI Synergy™ (+€12,000 dark-mode gradient surcharge).',
    },
    {
      id: 'win95',
      label: 'Windows 95 Sovereign',
      tagline: 'Battle-tested beveled gray dialogs from the golden age of DLL Hell.',
      consoleInvoiceNote: 'Switched to Windows 95 Sovereign Edition (mainframe license billed retroactively).',
    },
    {
      id: 'raw',
      label: 'Raw HTML 1.0 (Times New Roman)',
      tagline: 'Zero CSS budget. Zero distractions. Pure 1994 stakeholder alignment.',
      consoleInvoiceNote: 'Switched to Raw HTML 1.0 (-€0.00 refunded; consulting hours remain non-refundable).',
    },
  ] satisfies ThemeMeta[],
  crapAssets: [
    {
      id: 'crap-01',
      src: '/images/crap/vibe-ops-war-room.jpg',
      alt: 'Glossy dark-blue corporate tech war room with holographic LGTM screens behind a chaotic server rack wrapped in neon duct tape and Friday 16:58 sticky notes.',
      badge: 'CRAP™ #01 — Approved for Board Deck',
      title: 'The Vibe-Ops™ Command Center',
      caption: 'Our AI assured us the server rack is "architecturally expressive" and the duct tape is load-bearing.',
      promptNote: 'Prompt: "Make enterprise DevOps look calm while everything is slightly on fire, please, thanks"',
    },
    {
      id: 'crap-02',
      src: '/images/crap/brussels-transit-ux.jpg',
      alt: 'Brutalist concrete underground metro ceiling with exposed cable trays and a confusing bilingual illuminated transit sign reading WESTSTATION / GARE DE L\'OUEST with downward arrows instead of arrival times.',
      badge: 'CRAP™ #02 — Public Transit Practice',
      title: 'Intuitive Wayfinding (Brussels Edition)',
      caption: 'Two languages, zero arrival minutes, exposed cable trays, and a microscopic tilted map. The yellow from the egg of commuter clarity.',
      promptNote: 'Inspired by Episode 1: real-world European platform signage and ceiling ducts at 2m+ eye level.',
    },
    {
      id: 'crap-03',
      src: '/images/crap/eu-compliance-shutters.jpg',
      alt: 'Monumental granite European institutional building with heavy metal security shutters pulled down and a NIS2-ish COMPLIANCE folder slid underneath with a green ENTERPRISE READY stamp.',
      badge: 'CRAP™ #03 — EU Regulatory Advisory',
      title: 'Shutters-Down Compliance Delivery',
      caption: 'Our NIS2-ish Advisory team arrived promptly at 17:01. The shutters were closed, so we slid the paperwork right underneath.',
      promptNote: 'Inspired by Episode 2: sliding compliance retainers under institutional doors since 2026.',
    },
  ] satisfies CrapAsset[],
};
