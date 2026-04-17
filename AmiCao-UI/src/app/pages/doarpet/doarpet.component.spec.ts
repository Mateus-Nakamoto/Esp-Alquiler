import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoarPetComponent } from './doarpet.component';

describe('UpdateAddressComponent', () => {
  let component: DoarPetComponent;
  let fixture: ComponentFixture<DoarPetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoarPetComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoarPetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
