import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-pet',
  templateUrl: './add-pet.page.html',
  styleUrls: ['./add-pet.page.scss'],
})
export class AddPetPage implements OnInit {
  PetName: any;
  CurrentOwnerName: any;
  Species: any;
  // Age?: number;
  Shelter: any;

  private apiUrl = 'http://localhost:3000/api/pet/';

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit() {}

  addPet() {
    var name = (<HTMLInputElement>document.getElementById('name')).value;
    var species = (<HTMLInputElement>document.getElementById('species')).value;
    var owner = (<HTMLInputElement>document.getElementById('owner')).value;
    var shelter = (<HTMLInputElement>document.getElementById('shelter')).value;
    var formData = new FormData();
    formData.append('name', name);
    formData.append('species', species);
    formData.append('owner', owner);
    formData.append('shelter', shelter);
    this.http.post(this.apiUrl + 'addpet', formData).subscribe((data) => {
      alert(data);
      console.log(data);

      // this.refreshNotes ();
    });
  }
}
