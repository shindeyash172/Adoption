import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
private isLoggedin = false;

login(){
  this.isLoggedin=true;
}
logout(){
  this.isLoggedin=false;
}
get isAuthenticated() {
  return this.isLoggedin;
}
  constructor() { }
}
