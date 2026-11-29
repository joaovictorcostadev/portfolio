import { Component, inject } from '@angular/core';
import { PROFILE_DATA } from '../../core/dumb/profile.dumb';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-presentation',
  imports: [],
  templateUrl: './presentation.component.html',
  styleUrl: './presentation.component.scss',
})
export class PresentationComponent {
  private readonly languageService = inject(LanguageService);

  readonly t = this.languageService.translations;
  readonly profile = PROFILE_DATA;
}
