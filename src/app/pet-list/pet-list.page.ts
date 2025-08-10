import { Component, OnInit } from '@angular/core';
import { PetService } from '../services/pet.service';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pet-list',
  templateUrl: './pet-list.page.html',
  styleUrls: ['./pet-list.page.scss'],
})
export class PetListPage implements OnInit {
  pets: any = [];
  readonly APIURI = 'http://localhost:3000/api/pet/';
  constructor(
    private service: PetService,
    private router: Router,
    private autService: AuthService,
    private http: HttpClient
  ) {
    // this.pets=this.service.getAllPets();
  }
  refreshPets() {
    this.http.get(this.APIURI + 'pet-list').subscribe((data) => {
      this.pets = data;
    });
  }
  delete(id: any) {
    this.http.delete(this.APIURI + 'DeletePet?id=' + id).subscribe((data) => {
      alert(data);
      this.refreshPets();
    });
  }

  ngOnInit() {
    this.refreshPets();
  }

  login() {
    this.router.navigate(['/login']);
  }
}
