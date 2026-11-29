import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { TRANSLATIONS } from '../dumb/translations.dumb';
import { Language } from '../interfaces/translation.interface';

const LANGUAGE_STORAGE_KEY = 'portfolio-language';

/**
 * Manages the active interface language and exposes reactive translations.
 */
@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly _language = signal<Language>(this.getInitialLanguage());

  readonly currentLanguage = this._language.asReadonly();
  readonly translations = computed(() => TRANSLATIONS[this._language()]);

  constructor() {
    effect(() => {
      const lang = this._language();
      this.applyDocumentLanguage(lang);
      this.persistLanguage(lang);
    });
  }

  setLanguage(language: Language): void {
    this._language.set(language);
  }

  toggleLanguage(): void {
    this._language.update((current) => (current === 'pt' ? 'en' : 'pt'));
  }

  private getInitialLanguage(): Language {
    try {
      const saved = globalThis.localStorage?.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'pt' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage access errors.
    }

    const browserLang = globalThis.navigator?.language?.toLowerCase() ?? '';
    return browserLang.startsWith('pt') ? 'pt' : 'en';
  }

  private applyDocumentLanguage(language: Language): void {
    const root = this.document?.documentElement;
    if (!root) {
      return;
    }

    root.lang = language === 'pt' ? 'pt-BR' : 'en';
  }

  private persistLanguage(language: Language): void {
    try {
      globalThis.localStorage?.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors.
    }
  }
}
