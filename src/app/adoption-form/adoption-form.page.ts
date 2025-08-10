import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PetService } from '../services/pet.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-adoption-form',
  templateUrl: 'adoption-form.page.html',
  styleUrls: ['adoption-form.page.scss'],
})
export class AdoptionFormPage {
  pet;
  adopterName: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private petService: PetService
  ) {
    const petIdParam = this.route.snapshot.paramMap.get('id');
    const petId = petIdParam ? parseInt(petIdParam, 10) : null;

    if (petId !== null) {
      this.pet = this.petService.getPetById(petId);
    } else {
    }
  }

  submitAdoptionForm() {
    if (this.isAuthenticated) {
      const formData = {
        petName: this.pet?.name, // Corrected this.name to this.pet.name
        adopterName: this.adopterName,
        // Add other form fields...
      };

      // Add the submitted data to the DataService
      this.petService.addSubmittedForm(formData);

      this.router.navigate(['/pet-list']);
    } else {
      this.router.navigate(['/login']);
    }
console.log(this.petService.submittedForms);
    
  }

  get isAuthenticated() {
    return this.authService.isAuthenticated;
  }

}
