import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VlsiCaseStudyComponent } from './vlsi-case-study.component';

describe('VlsiCaseStudyComponent', () => {
  let component: VlsiCaseStudyComponent;
  let fixture: ComponentFixture<VlsiCaseStudyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VlsiCaseStudyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VlsiCaseStudyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
