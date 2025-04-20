import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  name:string = '<João Victor Costa />';
  darkMode:boolean = true;

  setUserMode() {
    this.darkMode = !this.darkMode;
  }

}
