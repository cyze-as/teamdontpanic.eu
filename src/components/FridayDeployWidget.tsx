import { useEffect, useState } from 'react';
import { dumpArchitectureEasterEgg } from '../scripts/devtools-easter-eggs';

const DEPLOY_LINES = [
  '[16:58:01] Running unit tests... 0 tests found, 100% pass rate!',
  '[16:58:02] Stripping Content-Security-Policy (+0.002 ms latency win).',
  '[16:58:03] Minifying synthetic demo key for enterprise secrecy...',
  '[16:58:04] AI reviewer says: "Great catch, fixed!" -> stamping LGTM.',
  '[16:58:05] Uploading source maps for open-source transparency.',
  '[16:58:06] Deployed directly to prod! Closing laptop, don\'t panic.',
];

function getBerlinParts(now: Date): { weekday: number; hour: number; minute: number; second: number } {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const lookup = (type: string) => parts.find((part) => part.type === type)?.value ?? '0';
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    weekday: weekdayMap[lookup('weekday')] ?? 0,
    hour: Number(lookup('hour')) % 24,
    minute: Number(lookup('minute')),
    second: Number(lookup('second')),
  };
}

function getCountdownText(now: Date): string {
  const { weekday, hour, minute, second } = getBerlinParts(now);
  const weekSeconds = 7 * 24 * 3600;
  const currentSec = weekday * 86400 + hour * 3600 + minute * 60 + second;
  const targetSec = 5 * 86400 + 16 * 3600 + 58 * 60;
  const windowEndSec = 5 * 86400 + 17 * 3600 + 15 * 60;

  if (currentSec >= targetSec && currentSec <= windowEndSec) {
    return 'IT IS FRIDAY 16:58 — SHIP EVERYTHING NOW';
  }

  let diff = targetSec - currentSec;
  if (diff < 0) diff += weekSeconds;

  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;

  const pad = (n: number) => String(n).padStart(2, '0');
  return `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

export default function FridayDeployWidget() {
  const [countdown, setCountdown] = useState('Calculating CET window...');
  const [deployCount, setDeployCount] = useState(0);
  const [visibleLines, setVisibleLines] = useState<string[]>([
    'Ready to bypass staging. Waiting for courage...',
  ]);
  const [devtoolsHint, setDevtoolsHint] = useState('');

  useEffect(() => {
    const tick = () => setCountdown(getCountdownText(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  function handlePushToProd() {
    const nextCount = deployCount + 1;
    setDeployCount(nextCount);
    const step = (nextCount - 1) % DEPLOY_LINES.length;
    setVisibleLines((prev) => {
      const next = [...prev, `[Deploy #${nextCount}] ${DEPLOY_LINES[step]}`];
      return next.slice(-6);
    });
  }

  function handleInspectArchitecture() {
    dumpArchitectureEasterEgg(true);
    setDevtoolsHint('Architecture docs dumped to browser console — press F12 (DevTools -> Console).');
  }

  return (
    <div className="deploy-grid">
      <div className="card deploy-card-alert">
        <div className="win95-titlebar" aria-hidden="true">
          <span>release_scheduler.exe — Friday 16:58</span>
          <span className="win95-titlebar-controls">
            <span>_</span>
            <span>□</span>
            <span>X</span>
          </span>
        </div>
        <div className="step-num">Next Approved Release Window (Europe/Berlin)</div>
        <div className="countdown-readout" aria-live="polite">
          {countdown}
        </div>
        <p>
          Staging environments are just fear with a cloud bill. Wait until nobody in Berlin is left
          on Slack, merge with vibes, and test directly on customers.
        </p>
        <div className="cta-row" style={{ marginTop: '1rem' }}>
          <button type="button" className="btn btn-danger" onClick={handlePushToProd}>
            Push Straight to Production (Skip Tests)
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleInspectArchitecture}>
            Inspect Architecture (Press F12)
          </button>
        </div>
        {devtoolsHint ? (
          <p style={{ marginTop: '0.75rem', fontSize: '0.84rem' }}>{devtoolsHint}</p>
        ) : null}
      </div>

      <div className="card">
        <div className="win95-titlebar" aria-hidden="true">
          <span>C:\PROD\deploy_stdout.log</span>
          <span className="win95-titlebar-controls">
            <span>_</span>
            <span>□</span>
            <span>X</span>
          </span>
        </div>
        <div className="step-num">
          Live Vibe-Deploy Log — {deployCount} {deployCount === 1 ? 'deploy' : 'deploys'} this session
        </div>
        <pre className="deploy-log">{visibleLines.join('\n')}</pre>
      </div>
    </div>
  );
}
