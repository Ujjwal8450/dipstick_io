import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrategiCaseStudyComponent } from './strategi-case-study.component';

describe('StrategiCaseStudyComponent', () => {
  let component: StrategiCaseStudyComponent;
  let fixture: ComponentFixture<StrategiCaseStudyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StrategiCaseStudyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StrategiCaseStudyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
