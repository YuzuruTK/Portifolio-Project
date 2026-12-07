import { createContext, useContext, useEffect, useMemo, useState } from 'react';
export const THEME_OPTIONS = [
  { id: 'light', label: 'Light', subtitle: 'Clean / daylight' },
  { id: 'dark', label: 'Dark', subtitle: 'Midnight / violet' },
  { id: 'phantom', label: 'Phantom', subtitle: 'The rebellion' },
  { id: 'strikers', label: 'Strikers', subtitle: 'The road trip' },
];
const validThemes = THEME_OPTIONS.map(({ id }) => id);
const ThemeContext = createContext(null);
function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem('theme');
  if (validThemes.includes(saved)) return saved;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme);
  useEffect(() => { document.documentElement.dataset.theme = theme; window.localStorage.setItem('theme', theme); }, [theme]);
  const value = useMemo(() => ({
    theme,
    setTheme: next => { if (validThemes.includes(next)) setThemeState(next); },
    toggleTheme: () => setThemeState(current => current === 'light' ? 'dark' : 'light'),
    themes: THEME_OPTIONS,
    colors: { background: 'var(--color-background)', text: 'var(--color-text)', accent: 'var(--color-accent)', cardBg: 'var(--color-surface)', navBg: 'var(--color-nav)' },
  }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
