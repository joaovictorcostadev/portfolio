import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';

/**
 * Manages the application's color theme (dark/light) and persists the user's choice.
 */
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly _theme = signal<ThemeMode>(this.getInitialTheme());

  readonly theme = this._theme.asReadonly();
  readonly isDarkMode = computed(() => this._theme() === 'dark');

  constructor() {
    effect(() => {
      const currentTheme = this._theme();
      this.applyTheme(currentTheme);
      this.persistTheme(currentTheme);
    });
  }

  setTheme(mode: ThemeMode): void {
    this._theme.set(mode);
  }

  toggleTheme(): void {
    this._theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  private getInitialTheme(): ThemeMode {
    try {
      const saved = globalThis.localStorage?.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore storage access errors (e.g. restricted environments).
    }

    return 'dark';
  }

  private applyTheme(mode: ThemeMode): void {
    const root = this.document?.documentElement;
    if (!root) {
      return;
    }

    root.classList.toggle('light', mode === 'light');
  }

  private persistTheme(mode: ThemeMode): void {
    try {
      globalThis.localStorage?.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors.
    }
  }
}
