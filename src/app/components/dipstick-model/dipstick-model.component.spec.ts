import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DipstickModelComponent } from './dipstick-model.component';

describe('DipstickModelComponent', () => {
  let component: DipstickModelComponent;
  let fixture: ComponentFixture<DipstickModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DipstickModelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DipstickModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
