import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { YourSubmittedFormPageRoutingModule } from './your-submitted-form-routing.module';

import { YourSubmittedFormPage } from './your-submitted-form.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    YourSubmittedFormPageRoutingModule
  ],
  declarations: [YourSubmittedFormPage]
})
export class YourSubmittedFormPageModule {}
