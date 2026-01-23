import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet, Dashboard],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
