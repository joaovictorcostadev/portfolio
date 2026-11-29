import { Component, inject } from '@angular/core';
import { SplashScreenComponent } from "../components/splash-screen/splash-screen.component";
import { SplashService } from '../core/services/splash.service';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../components/header/header.component';
import { PresentationComponent } from '../components/presentation/presentation.component';
import { ExperienceComponent } from '../components/experience/experience.component';
import { ProjectsComponent } from '../components/projects/projects.component';
import { ContactComponent } from '../components/contact/contact.component';
import { ThemeService } from '../core/services/theme.service';
import { LanguageService } from '../core/services/language.service';

@Component({
  selector: 'app-root',
  imports: [
    SplashScreenComponent,
    CommonModule,
    HeaderComponent,
    PresentationComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  title = 'portfolio';

  splashState:boolean = true;
  splashService = inject(SplashService);
  private readonly themeService = inject(ThemeService);
  private readonly languageService = inject(LanguageService);
  readonly t = this.languageService.translations;
  readonly currentYear = new Date().getFullYear();

  constructor() {
    this.splashService.getSplashVisibility().subscribe((state) => {
      this.splashState = state;
    });
  }


}
