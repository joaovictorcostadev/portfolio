import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Language } from '../../core/interfaces/translation.interface';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  private readonly themeService = inject(ThemeService);
  private readonly languageService = inject(LanguageService);

  name:string = '<João Victor Costa />';
  readonly darkMode = this.themeService.isDarkMode;
  readonly currentLanguage = this.languageService.currentLanguage;
  readonly t = this.languageService.translations;
  readonly isMenuOpen = signal(false);

  setUserMode(): void {
    this.themeService.toggleTheme();
  }

  setLanguage(language: Language): void {
    this.languageService.setLanguage(language);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

}
