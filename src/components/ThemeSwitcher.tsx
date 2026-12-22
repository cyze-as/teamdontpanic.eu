import { useEffect, useState, type ChangeEvent } from 'react';
import {
  ALLOWED_THEMES,
  DEFAULT_THEME,
  SITE_CONFIG,
  THEME_STORAGE_KEY,
  type ThemeId,
} from '../config/site';

function isThemeId(value: string | null): value is ThemeId {
  return value !== null && (ALLOWED_THEMES as readonly string[]).includes(value);
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    const active = document.documentElement.dataset.theme ?? null;
    if (isThemeId(active)) {
      setTheme(active);
    }
  }, []);

  function applyTheme(nextValue: ThemeId, isSurprise = false) {
    setTheme(nextValue);
    document.documentElement.dataset.theme = nextValue;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextValue);
      const url = new URL(window.location.href);
      url.searchParams.set('theme', nextValue);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore storage or history restrictions.
    }

    const meta = SITE_CONFIG.themes.find((item) => item.id === nextValue);
    if (meta) {
      const prefix = isSurprise ? '[Brand Identity™ Roulette]' : '[Brand Identity™]';
      console.info(`${prefix} ${meta.consoleInvoiceNote}`);
    }
  }

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextValue = event.target.value;
    if (!isThemeId(nextValue)) return;
    applyTheme(nextValue);
  }

  function handleSurprise() {
    const candidates = ALLOWED_THEMES.filter((id) => id !== theme);
    if (candidates.length === 0) return;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    applyTheme(picked, true);
  }

  return (
    <div className="theme-switcher">
      <label htmlFor="tdp-theme-select">Brand Identity™:</label>
      <select
        id="tdp-theme-select"
        value={theme}
        onChange={handleChange}
        aria-label="Select Brand Identity theme"
      >
        {SITE_CONFIG.themes.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="btn btn-secondary btn-compact theme-surprise-btn"
        onClick={handleSurprise}
        title="Pick a random Brand Identity™ theme"
        aria-label="Surprise me with a random theme"
      >
        🎲 Surprise Me
      </button>
    </div>
  );
}
