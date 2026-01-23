import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { Layout } from './components/layout/layout';
import { Skills } from './components/skills/skills';
import { Dashboard } from './components/dashboard/dashboard';

export const routes: Routes = [
    {
        path: '', component: Layout, children: [
            {
                path: '', component: Dashboard
            },
            {
                path: 'home', component: Home
            },
            {
                path: 'about', component: About
            },
            {
                path: 'skills', component: Skills
            },
            {
                path: 'projects', component: Projects
            },
            {
                path: 'contact', component: Contact
            }
        ]
    }
    
];
