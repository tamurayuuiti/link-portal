import { getStorageItem } from './storage';

/* ========================================
   テーマ関連 Utility（React非依存の純粋関数）
   ======================================== */
export type Theme = 'light' | 'dark';

// ユーザーがボタンで選んだテーマだけを保存する。index.html のスクリプトと同じキーにすること。
// 以前の 'theme' には初回表示時の自動保存値も混ざっているため、別のキーにしている。
export const THEME_STORAGE_KEY = 'theme-preference';

function isValidTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark';
}

export function getSystemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getSavedTheme(): Theme | null {
  const saved = getStorageItem(THEME_STORAGE_KEY);
  return isValidTheme(saved) ? saved : null;
}

export function getInitialTheme(): Theme {
  return getSavedTheme() ?? getSystemTheme();
}
