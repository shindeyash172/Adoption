import { ComponentFixture, TestBed } from '@angular/core/testing';
import { YourSubmittedFormPage } from './your-submitted-form.page';

describe('YourSubmittedFormPage', () => {
  let component: YourSubmittedFormPage;
  let fixture: ComponentFixture<YourSubmittedFormPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(YourSubmittedFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
