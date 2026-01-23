import { Component, Input, Output , EventEmitter} from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-project-modal',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './project-modal.html',
  styleUrl: './project-modal.css',
})
export class ProjectModal {

  @Input() projectDetails: any;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  } 
}
