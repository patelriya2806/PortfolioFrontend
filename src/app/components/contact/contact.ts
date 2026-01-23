import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [HttpClientModule, FormsModule, NgIf],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
})
export class Contact {

  email = '';
  message = '';

  showSuccess = false;
  showError = false;

  responseMessage = '';

  constructor(private http: HttpClient) {}

  onSubmit() {

    if (!this.email || !this.message) {
      this.showError = true;
      this.responseMessage = 'Please fill in all fields.';
      setTimeout(() => this.showError = false, 3000);
      
      return;
    }

    this.http.post(
      // 'http://localhost:8080/api/contact',
      'https://portfolio-1jci.onrender.com/api/contact',
      { email: this.email, message: this.message },
      { responseType: 'text' }
    ).subscribe({
      next: () => {
        this.responseMessage = '';
        this.responseMessage = 'Your message has been sent successfully!';
        this.showSuccess = true;
        this.showError = false;
        this.email = '';
        this.message = '';
        
        setTimeout(() => this.showSuccess = false, 3000);
      },
      error: () => {
        this.responseMessage = '';
        this.responseMessage = 'Server error. Please try again Later.';
        this.showError = true;
        this.showSuccess = false;
        setTimeout(() => this.showError = false, 3000);
        
      }
    });
  }
}

