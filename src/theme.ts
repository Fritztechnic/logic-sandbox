/** Darstellungs-Einstellungen, gemeinsam für Sandbox und Anleitung. */
export type Theme = "light" | "dark";
export type Symbols = "name" | "din";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Speicher nicht verfügbar */
  }
}

let theme: Theme = read("logic-sandbox-theme") === "dark" ? "dark" : "light";
let symbols: Symbols = read("logic-sandbox-symbols") === "din" ? "din" : "name";

function apply(): void {
  if (typeof document !== "undefined") document.documentElement.dataset.theme = theme;
}
apply();

export const getTheme = (): Theme => theme;
export const getSymbols = (): Symbols => symbols;

export function setTheme(next: Theme): void {
  theme = next;
  write("logic-sandbox-theme", next);
  apply();
}

export function setSymbols(next: Symbols): void {
  symbols = next;
  write("logic-sandbox-symbols", next);
}
