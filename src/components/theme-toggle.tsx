'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';
const KEY = 'studio-theme';

/** Runs in <head> before paint so a saved choice never flashes the other theme. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem('${KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

const current = (): Theme => {
  const t = document.documentElement.dataset.theme;
  if (t === 'light' || t === 'dark') return t;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

/** Icons ship a "-dark" <source> keyed to the device setting; point those at the chosen theme instead. */
function syncPictures(theme: Theme) {
  document.querySelectorAll<HTMLSourceElement>('source[media*="prefers-color-scheme"], source[data-themed]').forEach(s => {
    s.dataset.themed = '1';
    s.media = theme === 'dark' ? 'all' : 'not all';
  });
}

/** Sun/moon button that switches light and dark and remembers the choice on this device. */
export function ThemeToggle({ className = 'btn secondary small', withLabel = false }: { className?: string; withLabel?: boolean }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const t = current();
    setTheme(t);
    if (!document.documentElement.dataset.theme) return; // no saved choice: icons already follow the device
    syncPictures(t);
    // Pages swap in new icons on navigation; keep them on the chosen theme too.
    const obs = new MutationObserver(() => syncPictures(current()));
    obs.observe(document.body, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [theme]);

  function toggle() {
    const next: Theme = current() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* private mode: still switches for this visit */ }
    syncPictures(next);
    setTheme(next);
  }

  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <button type="button" className={`${className} theme-toggle`} onClick={toggle} aria-label={label} title={label}>
      {withLabel
        ? <span className="nl">{theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
        : theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}
