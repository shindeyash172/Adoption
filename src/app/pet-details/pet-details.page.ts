import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pet-details',
  templateUrl: './pet-details.page.html',
  styleUrls: ['./pet-details.page.scss'],
})
export class PetDetailsPage implements OnInit {
  pet: any;
  readonly APIURI = 'http://localhost:3000/api/pet/';

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      console.log(this.pet);

      const petId = params['id']; // Assuming '_id' is the parameter name for pet ID
      console.log(petId);

      // Make HTTP GET request to fetch pet details by ID
      this.http
        .get(this.APIURI + `pet-details/${petId}`)
        .subscribe((data: any) => {
          this.pet = data;
          console.log(data);
        });
    });
  }
}
