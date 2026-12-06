"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="hover:bg-muted inline-flex size-10 items-center justify-center rounded-[var(--radius)]"
      aria-label="Basculer entre le mode clair et le mode sombre"
    >
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <Moon className="size-5 dark:hidden" aria-hidden />
    </button>
  );
}
