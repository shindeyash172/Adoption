import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PetService {
  private pets = [
    {
      id: 1,
      name: 'ABC',
      species: 'Dog',
      age: 2,
      shelter: 'Local',
      owner: 'yash',
    },
    {
      id: 2,
      name: 'XYZ',
      species: 'Dog',
      age: 2,
      shelter: 'Local',
      owner: 'yash',
    },
  ];

  submittedForms: any[] = [];
  constructor() {}


  getPetById(id: number) {
    return this.pets.find((pet) => pet.id === id);
  }
 
  addSubmittedForm(formData: any) {
    this.submittedForms.push(formData);
  }

  getSubmittedForms() {
    return this.submittedForms;
  }
}
