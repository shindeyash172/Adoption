import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
})
export class MenuPage implements OnInit {

  constructor(private menuController:MenuController,private authService: AuthService,private router:Router) { }
  // get isAuthenticated() {
  //   return this.authService.isAuthenticated;
  // }
  ngOnInit() {
  }
  logout() {
    this.authService.logout();
  }
  profile(){
    this.router.navigate(['/profile']);
    this.closeMenu();
  }
  closeMenu(){
      this.menuController.close();
  
  }
}
