import { Component, OnInit } from '@angular/core';
import { PetService } from '../services/pet.service';

@Component({
  selector: 'app-your-submitted-form',
  templateUrl: './your-submitted-form.page.html',
  styleUrls: ['./your-submitted-form.page.scss'],
})
export class YourSubmittedFormPage implements OnInit {
  submittedForms: any[] = [];

  constructor(private petService: PetService) {}

  ngOnInit() {
    this.submittedForms = this.petService.getSubmittedForms();
  }

}
