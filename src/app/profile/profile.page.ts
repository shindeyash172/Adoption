import { Component, OnInit } from '@angular/core';
import { ProfileService } from '../services/profile.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  profilePicUrl: string = 'path/to/profile-pic.jpg';
  userName: string = 'John Doe';

  profileoptions:any;

  constructor(private profileService:ProfileService,private router:Router) { 
    this.profileoptions=this.profileService.getAllProfileOptions();
  }
submitted(){
  this.router.navigate(['/your-submitted-form']);
}

  ngOnInit() {
  }

}
