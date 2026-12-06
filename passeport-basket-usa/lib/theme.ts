import type { Brand } from "@/config/brands";

const FONT_FAMILIES = {
  inter: '"Inter Variable"',
  outfit: '"Outfit Variable"',
  fraunces: '"Fraunces Variable"',
} as const;

type Palette = Brand["theme"]["light"];

function paletteVars(p: Palette): string {
  return [
    `--background:${p.background}`,
    `--foreground:${p.foreground}`,
    `--primary:${p.primary}`,
    `--primary-foreground:${p.primaryForeground}`,
    `--accent:${p.accent}`,
    `--accent-foreground:${p.accentForeground}`,
    `--muted:${p.muted}`,
    `--muted-foreground:${p.mutedForeground}`,
    `--border:${p.border}`,
  ].join(";");
}

/** Feuille de style injectée dans <head> : jetons de la marque en clair et en sombre. */
export function brandThemeCss(brand: Brand): string {
  const { theme } = brand;
  const common = [
    `--radius:${theme.radius}`,
    `--font-heading-family:${FONT_FAMILIES[theme.fonts.heading]}`,
    `--font-body-family:${FONT_FAMILIES[theme.fonts.body]}`,
  ].join(";");
  return `:root{${common};${paletteVars(theme.light)}}html.dark{${paletteVars(theme.dark)}}`;
}

/**
 * Script bloquant minuscule : applique le thème (choix enregistré ou préférence système)
 * avant le premier rendu pour éviter le flash.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})();`;
