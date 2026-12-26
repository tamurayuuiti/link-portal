import { afterEach, describe, expect, it, vi } from 'vitest'
import { getInitialTheme, getSavedTheme, THEME_STORAGE_KEY } from './theme'

function stubBrowser(saved: Record<string, string>, prefersDark: boolean) {
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null })
  vi.stubGlobal('window', { matchMedia: () => ({ matches: prefersDark }) })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('getInitialTheme', () => {
  it('保存がなければ OS の設定に従う', () => {
    stubBrowser({}, true)
    expect(getInitialTheme()).toBe('dark')
    stubBrowser({}, false)
    expect(getInitialTheme()).toBe('light')
  })

  it('ボタンで選んだテーマは OS の設定より優先する', () => {
    stubBrowser({ [THEME_STORAGE_KEY]: 'light' }, true)
    expect(getInitialTheme()).toBe('light')
  })

  it('以前のバージョンが自動保存した値は使わない', () => {
    stubBrowser({ theme: 'light' }, true)
    expect(getInitialTheme()).toBe('dark')
  })
})

describe('getSavedTheme', () => {
  it('不正な値は無視する', () => {
    stubBrowser({ [THEME_STORAGE_KEY]: 'blue' }, false)
    expect(getSavedTheme()).toBeNull()
  })

  it('localStorage が使えなくても例外にならない', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('SecurityError')
      },
    })
    expect(getSavedTheme()).toBeNull()
  })
})
