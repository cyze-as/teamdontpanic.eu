export interface TeamMember {
  id: string;
  name: string;
  role: string;
  office: string;
  favoriteHeader: string;
  quote: string;
  shortBio: string;
  extendedBio: string;
  crapNote: string;
  imageBase: string;
  src: string;
  win95Src: string;
  faxSrc: string;
  crtSrc: string;
  alt: string;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'dieter',
    name: 'Dr. Dieter Vibe-Schmidt',
    role: 'Chief Prompt Officer (Fictional)',
    office: 'Berlin / Espresso Machine',
    favoriteHeader: 'X-Code-Review: LGTM',
    quote: 'Honestly, staging is not the yellow from the egg.',
    shortBio: 'Turns 2-sentence Slack messages into enterprise roadmaps before espresso.',
    extendedBio:
      'After discovering he could replace three architecture committees with a calm voice note at 11:47 CET, Dieter founded our Prompt & Pray practice. He measures software quality strictly by how quickly the AI replies with confident reassurance.',
    crapNote: 'CRAP™ portrait: fictional persona, not modeled on any real person.',
    imageBase: 'dieter-vibe-schmidt',
    src: '/images/team/dieter-vibe-schmidt.jpg',
    win95Src: '/images/team/dieter-vibe-schmidt-win95.png',
    faxSrc: '/images/team/dieter-vibe-schmidt-fax.png',
    crtSrc: '/images/team/dieter-vibe-schmidt-crt.png',
    alt: 'Satirical AI stock portrait of fictional executive Dr. Dieter Vibe-Schmidt wearing glasses and a black turtleneck, holding a mug labeled LGTM.',
  },
  {
    id: 'chantal',
    name: 'Chantal "LGTM" De Vries',
    role: 'VP of Friday 16:58 Releases & Shutters Diplomacy (Fictional)',
    office: 'Brussels (Outside Closed Doors)',
    favoriteHeader: 'X-Deploy-Schedule: Friday-1658-CET',
    quote: 'The AI said "Great catch, fixed!" — why would I open the diff?',
    shortBio: 'Leads the Brussels NIS2-ish practice and unchallenged Friday shipping velocity.',
    extendedBio:
      'Chantal holds the pan-European speed record for sliding a thick NIS2-ish compliance folder neatly underneath closed metal shutters at 17:01 sharp. She views staging environments as expensive hesitation and treats every unanswered email as tacit approval.',
    crapNote: 'CRAP™ portrait: fictional persona, not modeled on any real person.',
    imageBase: 'chantal-de-vries',
    src: '/images/team/chantal-de-vries.jpg',
    win95Src: '/images/team/chantal-de-vries-win95.png',
    faxSrc: '/images/team/chantal-de-vries-fax.png',
    crtSrc: '/images/team/chantal-de-vries-crt.png',
    alt: 'Satirical corporate portrait of fictional executive Chantal De Vries holding a NIS2-ish folder stamped APPROVED outside closed granite-building shutters.',
  },
  {
    id: 'sven-ole',
    name: 'Sven-Ole Lindqvist',
    role: 'Principal jQuery 3.4.1 Archaeologist (Fictional)',
    office: 'Stockholm / Vault 3.4.1',
    favoriteHeader: 'X-Powered-By: Vibes/0.9-beta',
    quote: 'Never touch a running system — especially if nobody knows what it does.',
    shortBio: 'Sworn guardian of /vendor/jquery-3.4.1.min.js and our 9 Brand Identities™.',
    extendedBio:
      'Sven-Ole has not executed npm audit fix since 2019 out of deep respect for historical software preservation. He oversees our 64-color Windows 95 dithered assets, insists source maps belong in public folders, and keeps a backup floppy labeled "FINAL".',
    crapNote: 'CRAP™ portrait: fictional persona, not modeled on any real person.',
    imageBase: 'sven-ole-lindqvist',
    src: '/images/team/sven-ole-lindqvist.jpg',
    win95Src: '/images/team/sven-ole-lindqvist-win95.png',
    faxSrc: '/images/team/sven-ole-lindqvist-fax.png',
    crtSrc: '/images/team/sven-ole-lindqvist-crt.png',
    alt: 'Satirical tech portrait of fictional engineer Sven-Ole Lindqvist in a Nordic knit sweater holding a 3.5-inch floppy disk labeled jQuery 3.4.1.',
  },
  {
    id: 'clippy-9000',
    name: 'Clippy-9000 (vibe-preview-0.9-beta)',
    role: 'Head of Strategic Blindness & Headerless Speed (Fictional)',
    office: 'Production (= Staging)',
    favoriteHeader: 'X-Security-Strategy: Just-Do-It',
    quote: 'Zero alerts detected. Please close your laptop for the weekend.',
    shortBio: 'Uninstalled monitoring on Day 1 and stripped CSP/HSTS to save 0.002 ms.',
    extendedBio:
      'Promoted directly from floating corner assistant to executive leadership, Clippy-9000 keeps our uptime dashboard permanently green by declining to measure downtime. When pressed about exposed .env samples, it politely offers to rename them THING_2.',
    crapNote: 'CRAP™ portrait: fictional sentient paperclip mascot.',
    imageBase: 'clippy-9000',
    src: '/images/team/clippy-9000.jpg',
    win95Src: '/images/team/clippy-9000-win95.png',
    faxSrc: '/images/team/clippy-9000-fax.png',
    crtSrc: '/images/team/clippy-9000-crt.png',
    alt: 'Satirical 3D executive headshot of fictional chrome paperclip mascot Clippy-9000 wearing tiny glasses, suit collar, and tie in front of a 0 INCIDENTS screen.',
  },
] as const;
