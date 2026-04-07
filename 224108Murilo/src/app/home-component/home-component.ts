import { Component } from '@angular/core';

@Component({
  selector: 'app-home-component',
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.css'],
  standalone: false,
})
export class HomeComponent {

  showBanner: boolean = true;

  toggleBanner() {
    this.showBanner = !this.showBanner;
  }

}