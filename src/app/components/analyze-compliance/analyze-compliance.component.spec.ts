import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyzeComplianceComponent } from './analyze-compliance.component';

describe('AnalyzeComplianceComponent', () => {
  let component: AnalyzeComplianceComponent;
  let fixture: ComponentFixture<AnalyzeComplianceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AnalyzeComplianceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AnalyzeComplianceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
