import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExecutingBetterComponent } from './executing-better.component';

describe('ExecutingBetterComponent', () => {
  let component: ExecutingBetterComponent;
  let fixture: ComponentFixture<ExecutingBetterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExecutingBetterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExecutingBetterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
