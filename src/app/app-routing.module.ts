import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
// import { AdoptionFormPage } from './adoption-form/adoption-form.page';
import { PetDetailsPage } from './pet-details/pet-details.page';
import { AdoptionFormPage } from './adoption-form/adoption-form.page';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'pet-list',
    pathMatch: 'full',
  },

  {
    path: 'pet-details/:id',
    loadChildren: () =>
      import('./pet-details/pet-details.module').then(
        (m) => m.PetDetailsPageModule
      ),
  },
  {
    path: 'adoption-form',
    loadChildren: () =>
      import('./adoption-form/adoption-form.module').then(
        (m) => m.AdoptionFormPageModule
      ),
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./login/login.module').then((m) => m.LoginPageModule),
  },
  {
    path: 'signup',
    loadChildren: () =>
      import('./signup/signup.module').then((m) => m.SignupPageModule),
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('./profile/profile.module').then((m) => m.ProfilePageModule),
  },
  {
    path: 'menu',
    loadChildren: () =>
      import('./menu/menu.module').then((m) => m.MenuPageModule),
  },
  {
    path: 'your-submitted-form',
    loadChildren: () =>
      import('./your-submitted-form/your-submitted-form.module').then(
        (m) => m.YourSubmittedFormPageModule
      ),
  },
  {
    path: 'pet-list',
    loadChildren: () =>
      import('./pet-list/pet-list.module').then((m) => m.PetListPageModule),
  },
  {
    path: 'add-pet',
    loadChildren: () =>
      import('./add-pet/add-pet.module').then((m) => m.AddPetPageModule),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
