import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Portfolio } from '../../services/portfolio';
@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  title: string = '';
  summary: string = '';

  constructor(private portfolioService: Portfolio) {}

  ngOnInit() {
    console.log('About component initialized');
    const aboutInfo = this.portfolioService.getAboutInfo();
    this.title = aboutInfo.title;
    this.summary = aboutInfo.summary;
  }
  
}
