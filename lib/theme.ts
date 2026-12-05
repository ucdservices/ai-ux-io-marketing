export const THEME_STORAGE_KEY = 'ai-ux-theme';

export const THEMES = [
  { id: 'paper', label: 'Paper', swatch: '#F2F0EB', scheme: 'light' },
  { id: 'glass', label: 'Glass', swatch: '#CDD8D6', scheme: 'light' },
  { id: 'stone', label: 'Stone', swatch: '#9A958A', scheme: 'light' },
  { id: 'graphite', label: 'Graphite', swatch: '#1E2022', scheme: 'dark' },
  { id: 'carbon', label: 'Carbon', swatch: '#121314', scheme: 'dark' },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

const themeSwatches = Object.fromEntries(
  THEMES.map((theme) => [theme.id, theme.swatch]),
);
const darkThemes = Object.fromEntries(
  THEMES.filter((theme) => theme.scheme === 'dark').map((theme) => [
    theme.id,
    true,
  ]),
);

/** Runs before paint. Same palette and fallback as vijay.ai. */
export const THEME_BOOT_SCRIPT = `(function(){
  var themes = ${JSON.stringify(themeSwatches)};
  var dark = ${JSON.stringify(darkThemes)};
  var key = ${JSON.stringify(THEME_STORAGE_KEY)};
  var theme = "paper";
  try {
    var stored = localStorage.getItem(key);
    if (stored && Object.prototype.hasOwnProperty.call(themes, stored)) {
      theme = stored;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "graphite";
    }
  } catch (error) {
    try {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        theme = "graphite";
      }
    } catch (mediaError) {
      theme = "paper";
    }
  }
  document.documentElement.setAttribute("data-theme", theme);
  var metas = document.querySelectorAll('meta[name="theme-color"]');
  for (var index = 0; index < metas.length; index += 1) {
    metas[index].setAttribute("content", themes[theme]);
  }
  var scheme = dark[theme] ? "root dark" : "root light";
  var applyNve = function () {
    if (document.body) document.body.setAttribute("nve-theme", scheme);
  };
  if (document.body) applyNve();
  else document.addEventListener("DOMContentLoaded", applyNve);
})();`;
