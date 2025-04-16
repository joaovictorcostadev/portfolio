import { Component, inject, OnInit } from '@angular/core';
import { WelcomeMessagesInterface } from '../../core/interfaces/welcome-message.interface';
import { WelcomeMessagesDumb } from '../../core/dumb/welcome-message.dumb';
import { SplashService } from '../../core/services/splash.service';

@Component({
  selector: 'app-splash-screen',
  imports: [],
  templateUrl: './splash-screen.component.html',
  styleUrl: './splash-screen.component.scss'
})
export class SplashScreenComponent implements OnInit {

  welcomeMessages: WelcomeMessagesInterface[];
  welcomeText:string = "Bem vindo";
  indexInteval:number = 0;
  splashService = inject(SplashService);

  constructor() {
    this.welcomeMessages = WelcomeMessagesDumb.welcomeMessages
  }

  ngOnInit(): void {
    this.displayMessage();
  }

  displayMessage(): void {

    let intervalId = setInterval(() => {

      this.welcomeText = this.welcomeMessages[this.indexInteval].message;
      this.indexInteval++;

      if (this.indexInteval === this.welcomeMessages.length) {
        clearInterval(intervalId);
        this.splashService.hideSplash();
      }

    }, 200);

  }

}
