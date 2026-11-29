import { Component, DestroyRef, inject, signal } from '@angular/core';
import { PROFILE_DATA } from '../../core/dumb/profile.dumb';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly languageService = inject(LanguageService);
  private readonly destroyRef = inject(DestroyRef);

  readonly t = this.languageService.translations;
  readonly profile = PROFILE_DATA;
  readonly copiedEmail = signal(false);

  readonly whatsappUrl =
    PROFILE_DATA.socialLinks.find((link) => link.id === 'whatsapp')?.url ?? '';
  readonly linkedinUrl =
    PROFILE_DATA.socialLinks.find((link) => link.id === 'linkedin')?.url ?? '';

  private copyTimeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyTimeoutId) {
        clearTimeout(this.copyTimeoutId);
      }
    });
  }

  async copyEmail(): Promise<void> {
    try {
      await globalThis.navigator?.clipboard?.writeText(this.profile.email);
      this.copiedEmail.set(true);

      if (this.copyTimeoutId) {
        clearTimeout(this.copyTimeoutId);
      }

      this.copyTimeoutId = setTimeout(() => {
        this.copiedEmail.set(false);
        this.copyTimeoutId = null;
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }
}
