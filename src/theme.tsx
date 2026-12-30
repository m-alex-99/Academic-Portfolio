import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';

export const themes = ['clasic', 'dark', 'midnight', 'violet', 'light'] as const;
export type Theme = (typeof themes)[number];
const storageKey = 'portfolio.theme.v1';

export function isTheme(value: string | null): value is Theme {
  return themes.some((theme) => theme === value);
}

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(storageKey);
    return isTheme(saved) ? saved : 'clasic';
  } catch (error) {
    console.warn('Unable to read the saved theme:', error);
    return 'clasic';
  }
}

const ThemeContext = createContext<{ theme: Theme; setTheme: (theme: Theme) => void } | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    const background = getComputedStyle(document.documentElement).getPropertyValue('--ink-950').trim().split(/\s+/).map(Number);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', `rgb(${background.join(', ')})`);
  }, [theme]);

  function chooseTheme(next: Theme) {
    setTheme(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch (error) {
      console.warn('Unable to save the theme:', error);
    }
  }

  return <ThemeContext.Provider value={{ theme, setTheme: chooseTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
