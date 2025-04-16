import { Component, inject } from '@angular/core';
import { SplashScreenComponent } from "../components/splash-screen/splash-screen.component";
import { SplashService } from '../core/services/splash.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [SplashScreenComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  title = 'portfolio';

  splashState:boolean = true;
  splashService = inject(SplashService);

  constructor() {
    this.splashService.getSplashVisibility().subscribe((state) => {
      this.splashState = state;
    });
  }


}
