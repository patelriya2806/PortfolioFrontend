import { Component } from '@angular/core';
import { Home } from '../home/home';
import { About } from '../about/about';
import { Skills } from '../skills/skills';
import { Contact } from '../contact/contact';
import { Projects } from '../projects/projects';

@Component({
  selector: 'app-dashboard',
  imports: [Home, About, Skills, Projects, Contact],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
