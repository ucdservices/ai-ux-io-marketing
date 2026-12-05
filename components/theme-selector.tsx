'use client';

import { useLayoutEffect, useRef } from 'react';
import { THEME_STORAGE_KEY, THEMES, type ThemeId } from '@/lib/theme';

const themeIds = new Set<string>(THEMES.map((theme) => theme.id));

function isTheme(value: string | null): value is ThemeId {
  return value !== null && themeIds.has(value);
}

function systemTheme(): ThemeId {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'graphite'
    : 'paper';
}

function readStored(): ThemeId | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function syncThemeColor() {
  const background = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-bg')
    .trim();
  if (!background) return;
  document.querySelectorAll('meta[name="theme-color"]').forEach((node) => {
    node.setAttribute('content', background);
  });
}

function applyTheme(theme: ThemeId) {
  const match = THEMES.find((entry) => entry.id === theme);
  document.documentElement.setAttribute('data-theme', theme);
  document.body?.setAttribute(
    'nve-theme',
    match?.scheme === 'dark' ? 'root dark' : 'root light',
  );
  syncThemeColor();
}

export function ThemeSelector() {
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const followSystem = useRef(true);

  useLayoutEffect(() => {
    const fieldset = fieldsetRef.current;
    if (!fieldset) return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    followSystem.current = readStored() === null;

    const paint = (theme: ThemeId) => {
      applyTheme(theme);
      const input = fieldset.querySelector<HTMLInputElement>(
        `input[value="${theme}"]`,
      );
      if (input) input.checked = true;
    };

    const onSystemChange = () => {
      if (followSystem.current) paint(systemTheme());
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      if (isTheme(event.newValue)) {
        followSystem.current = false;
        paint(event.newValue);
        return;
      }
      if (event.newValue === null) {
        followSystem.current = true;
        paint(systemTheme());
      }
    };

    paint(readStored() ?? systemTheme());
    fieldset.hidden = false;
    media.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);

    return () => {
      media.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return (
    <section className="theme-section">
      <div className="section__inner theme-section__inner">
        <fieldset
          ref={fieldsetRef}
          hidden
          className="theme-selector"
          data-theme-selector="true"
        >
          <legend className="theme-selector__legend">Theme</legend>
          <div className="theme-selector__options">
            {THEMES.map((theme) => (
              <label key={theme.id} className="theme-option">
                <input
                  type="radio"
                  name="theme"
                  value={theme.id}
                  onChange={() => {
                    followSystem.current = false;
                    try {
                      localStorage.setItem(THEME_STORAGE_KEY, theme.id);
                    } catch {
                      /* ignore private-mode storage */
                    }
                    applyTheme(theme.id);
                  }}
                />
                <span
                  className={`theme-swatch theme-swatch--${theme.id}`}
                  aria-hidden="true"
                />
                <span className="theme-option__label">{theme.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  );
}
