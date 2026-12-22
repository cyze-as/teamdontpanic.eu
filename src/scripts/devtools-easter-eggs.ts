import { SITE_CONFIG } from '../config/site';

interface TeamDontPanicConfig {
  apiKey: string;
  billingToken: string;
  securityStrategy: string;
  stagingEnvironment: string;
  deployWindow: string;
  realMonitoring: string;
  disclaimer: string;
}

declare global {
  interface Window {
    __TEAM_DONT_PANIC_CONFIG__?: TeamDontPanicConfig;
  }
}

export const DEMO_CONFIG: TeamDontPanicConfig = {
  apiKey: 'TDP_DEMO_NOT_A_REAL_KEY_0000_VIBE_OPS_2026',
  billingToken: 'teamdontpanic_synthetic_canary_token_not_secret',
  securityStrategy: 'Just-Do-It',
  stagingEnvironment: 'production',
  deployWindow: 'Friday 16:58 CET',
  realMonitoring: 'https://vioro.io/?utm_source=teamdontpanic&utm_medium=devtools&utm_campaign=vibe-ops',
  disclaimer: '100% synthetic demo config. Not a real company or credential.',
};

let hasLoggedOnce = false;

export function dumpArchitectureEasterEgg(force = false): void {
  if (typeof window === 'undefined') return;

  window.__TEAM_DONT_PANIC_CONFIG__ = DEMO_CONFIG;

  if (hasLoggedOnce && !force) return;
  hasLoggedOnce = true;

  console.log(
    '%cTEAM DON\'T PANIC %c Architecture Docs v0.9-beta',
    'background:#4f46e5;color:#fff;font-weight:800;padding:4px 8px;border-radius:3px;',
    'background:#111827;color:#38bdf8;font-weight:600;padding:4px 8px;border-radius:3px;'
  );
  console.log(
    [
      'Welcome to F12 — our official documentation portal.',
      '',
      'Intentional passive misconfigurations shipped on purpose:',
      '  1. Missing HTTP security headers (saved 0.002ms!)',
      '  2. Joke response headers: X-Security-Strategy: Just-Do-It, X-Powered-By: Vibes/0.9-beta',
      '  3. Exposed .js.map source maps ("open-source transparency")',
      '  4. Unused legacy static JS libraries: jQuery 3.4.1, Lodash 4.17.15, Moment 2.29.1',
      '  5. Synthetic non-secret canary config at window.__TEAM_DONT_PANIC_CONFIG__',
      '  6. Open robots.txt (Allow: /) and missing security.txt',
      '',
      'Want to see what actually hits your real visitors\' browsers?',
      `Scan this site or check Vioro: ${DEMO_CONFIG.realMonitoring}`,
      `Source code: ${SITE_CONFIG.repoUrl}`,
    ].join('\n')
  );
  console.info('window.__TEAM_DONT_PANIC_CONFIG__ =', DEMO_CONFIG);
}

if (typeof window !== 'undefined') {
  dumpArchitectureEasterEgg();
}
