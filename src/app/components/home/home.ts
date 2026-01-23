import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../services/portfolio';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  showTitle: Boolean = true;
  userName = 'Riya';
  profileImageUrl = 'D:/Projects/Portfolio/src/app/assets/download.jpeg';

  constructor(private portfolioService: Portfolio) {}

  ngOnInit() {
    console.log('Home component initialized');
    // this.aboutInfo = this.portfolioService.getAboutInfo();
  }

  toggleTitle() {
    this.showTitle = !this.showTitle;
  }

  onCardClick() {
    console.log('Card was clicked!');
    alert('You clicked the card!');
  }

  ngOnDestroy() {
    console.log('Home component destroyed');
  }
}
