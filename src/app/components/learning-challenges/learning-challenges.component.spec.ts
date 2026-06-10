import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearningChallengesComponent } from './learning-challenges.component';

describe('LearningChallengesComponent', () => {
  let component: LearningChallengesComponent;
  let fixture: ComponentFixture<LearningChallengesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LearningChallengesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LearningChallengesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
