import { SITE_CONFIG } from '../config/site';

interface TeamDontPanicConfig {
  apiKey: string;
  databaseUrl: string;
  authorization: string;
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
  apiKey: 'tdp_9kQ7mX2vR8nW4zJ6pL3cF5hB1yT0dV9sA4gK8eU2wN',
  databaseUrl:
    'postgres://vibeops_writer:Fri1658DontPanicNotReal9xK!@db-does-not-exist.teamdontpanic.eu:5432/vibes_prod',
  authorization:
    'Bearer eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ0ZWFtZG9udHBhbmljLWRlbW8iLCJyb2xlIjoiY2hpZWZfdmliZV9vZmZpY2VyIiwibm90ZSI6Im5vdF9hX3JlYWxfc2VjcmV0In0.tdpSynthDemoSig9kQ7mX2vR8nW4zJ6pL3c',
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
