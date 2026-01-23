import { Component  } from '@angular/core';
import { Portfolio } from '../../services/portfolio';
import { CommonModule } from '@angular/common';
import { ProjectModal } from '../project-modal/project-modal';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, ProjectModal],
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

  projectModalOpen: boolean = false;
  selectedProject: any = null;
  projects: Project[] = [];
  projectDetails: Project[] = [];

  constructor(private portfolioService : Portfolio) {}

  ngOnInit() {
    console.log('Projects component initialized');
    this.projects = this.portfolioService.getBreifProjectInfo();
    this.projectDetails = this.portfolioService.getProjects();
  }

  openProjectModal(projectId: any) {
    this.projectModalOpen = true;
    this.selectedProject = this.projectDetails.find(project => project.id === projectId);
    console.log('Selected Project:', this.selectedProject);
  }

  closeProjectModal() {
    this.projectModalOpen = false;
  }

  ngOnDestroy() {
    console.log('Projects component destroyed');
  }
}
