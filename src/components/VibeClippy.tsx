import { useEffect, useState } from 'react';

const CLIPPY_DISMISSED_KEY = 'tdp-clippy-dismissed';

const TIPS = [
  'It looks like you\'re deploying to production on Friday at 16:58. Should I strip your Content-Security-Policy?',
  'Pro tip: exposed .js.map source maps count as "radical open-source transparency" in the board deck.',
  'Why pay €14/month for staging when customers provide free integration testing every afternoon?',
  'Code review taking over 4 seconds? Just reply "Great catch, fixed!" and merge with vibes.',
];

export default function VibeClippy() {
  const [visible, setVisible] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CLIPPY_DISMISSED_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage errors.
    }
    setVisible(true);
  }, []);

  function handleShipIt() {
    const next = (tipIndex + 1) % TIPS.length;
    setTipIndex(next);
    console.info(`[VibeClippy™] Tip #${next + 1}: ${TIPS[next]}`);
  }

  function handleDismiss() {
    try {
      window.sessionStorage.setItem(CLIPPY_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="vibe-clippy" aria-label="VibeClippy retro assistant">
      <div className="win95-titlebar" aria-hidden="true">
        <span>VibeClippy™ Help</span>
        <span className="win95-titlebar-controls">
          <span>_</span>
          <span>□</span>
          <span>X</span>
        </span>
      </div>
      <div className="vibe-clippy-body">
        <div className="vibe-clippy-bubble">
          <p>{TIPS[tipIndex]}</p>
          <div className="vibe-clippy-actions">
            <button type="button" className="btn btn-primary btn-compact" onClick={handleShipIt}>
              Ship It
            </button>
            <button type="button" className="btn btn-secondary btn-compact" onClick={handleDismiss}>
              Go Away
            </button>
          </div>
        </div>
        <svg
          className="vibe-clippy-svg"
          width="46"
          height="58"
          viewBox="0 0 46 58"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15 16v28a9 9 0 0 0 18 0V12a11 11 0 0 0-22 0v30a5 5 0 0 0 10 0V18"
            stroke="#596370"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="18" r="4.5" fill="#ffffff" stroke="#111111" strokeWidth="1.5" />
          <circle cx="29" cy="18" r="4.5" fill="#ffffff" stroke="#111111" strokeWidth="1.5" />
          <circle cx="20" cy="18.5" r="2" fill="#111111" />
          <circle cx="30" cy="18.5" r="2" fill="#111111" />
          <path d="M14 11c3-2 6-2 9 0" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          <path d="M25 11c3-2 6-2 9 0" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </aside>
  );
}
