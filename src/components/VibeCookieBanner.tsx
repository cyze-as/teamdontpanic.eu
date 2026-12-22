import { useEffect, useRef, useState } from 'react';

const COOKIE_ACK_KEY = 'tdp-cookie-ack';

export default function VibeCookieBanner() {
  const [visible, setVisible] = useState(false);
  const [feedback, setFeedback] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(COOKIE_ACK_KEY) === '1') {
        document.documentElement.dataset.cookieAck = '1';
        return;
      }
    } catch {
      // Storage unavailable — show banner for this view.
    }
    setVisible(true);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function acknowledge(message: string) {
    document.documentElement.dataset.cookieAck = '1';
    try {
      window.sessionStorage.setItem(COOKIE_ACK_KEY, '1');
    } catch {
      // Ignore storage errors.
    }
    setFeedback(message);
    timerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 2500);
  }

  function closeNow() {
    document.documentElement.dataset.cookieAck = '1';
    try {
      window.sessionStorage.setItem(COOKIE_ACK_KEY, '1');
    } catch {
      // Ignore storage errors.
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="vibe-cookie-banner" role="dialog" aria-label="Cookie and vibes notice">
      <div className="win95-titlebar" aria-hidden="true">
        <span>cookies_gdpr_ish.exe</span>
        <span className="win95-titlebar-controls">
          <span>_</span>
          <span>□</span>
          <span>X</span>
        </span>
      </div>
      <div className="vibe-cookie-head">
        <strong>We Value Your Vibes™</strong>
        <button
          type="button"
          className="reveal-dismiss vibe-cookie-close"
          onClick={closeNow}
          aria-label="Close cookie notice"
        >
          ✕
        </button>
      </div>
      {feedback ? (
        <p className="vibe-cookie-feedback">{feedback}</p>
      ) : (
        <>
          <p className="vibe-cookie-copy">
            Zero analytics or ad trackers here — only a fixed non-tracking demo cookie for security
            scans.
          </p>
          <div className="vibe-cookie-actions">
            <button
              type="button"
              className="btn btn-primary btn-compact"
              onClick={() => acknowledge('Vibes accepted. Still zero analytics installed.')}
            >
              Accept All Vibes
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={() =>
                acknowledge(
                  'Privacy respected! We never installed analytics anyway — setting up GTM felt like work.'
                )
              }
            >
              Reject Vibes
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
