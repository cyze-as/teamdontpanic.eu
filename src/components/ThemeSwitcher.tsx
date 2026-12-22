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

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextValue = event.target.value;
    if (!isThemeId(nextValue)) return;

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
      console.info(`[Brand Identity™] ${meta.consoleInvoiceNote}`);
    }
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
    </div>
  );
}
