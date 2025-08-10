import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage  {
  username: string = '';
  email: string = '';
  password: string = '';

  constructor(private http: HttpClient) {}

  onSubmit() {
    const userData = {
      username: this.username,
      email: this.email,
      password: this.password
    };

    this.http.post<any>('http://localhost:3000/api/user/register', userData)
      .subscribe(
        response => {
          console.log('Registration successful', response);
          // Handle success, e.g., redirect to login page
        },
        error => {
          console.error('Registration failed', error);
          // Handle error, e.g., display error message to user
        }
      );
  }
}
