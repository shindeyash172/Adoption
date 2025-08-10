import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private profileOptions = [
    { id: 1, name: 'Your Submitted Enquires' },
    { id: 2, name: 'Your Pet Eqnuiries ' }
  ]
  getAllProfileOptions() {
    return this.profileOptions;    
  }
  getPetById(id: number) {
    return this.profileOptions.find(profileOptions => profileOptions.id === id);
  }
  constructor() { }
}
