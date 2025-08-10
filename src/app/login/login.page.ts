import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HttpClient } from '@angular/common/http'; // Import HttpClient for making HTTP requests

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  email: string = '';
  password: string = '';

  constructor(private http: HttpClient) {}

  onSubmit() {
    const loginData = {
      email: this.email,
      password: this.password,
    };

    this.http
      .post<any>('http://localhost:3000/api/user/login', loginData)
      .subscribe(
        (response) => {
          console.log('Login successful', response);
          // Handle success, e.g., redirect to dashboard
        },
        (error) => {
          console.error('Login failed', error);
          // Handle error, e.g., display error message to user
        }
      );
  }
}
