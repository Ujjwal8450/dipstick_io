import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-before-after-slider',
  templateUrl: './before-after-slider.component.html',
  styleUrls: ['./before-after-slider.component.css']
})
export class BeforeAfterSliderComponent implements OnInit {

  // This holds the slider's position, from 0 to 100
  sliderPosition: number = 70;

  beforeItems = [
    { text: 'Limited visibility into weak areas', description: 'Trainers/Experts could only see scores not the detailed breakdown of knowledge levels.' },
    { text: 'Delayed interventions', description: 'Knowledge gap identified during discussions or projects, not in a systematic way.' },
    { text: 'Generic teaching approach', description: 'One-size-fits-all lectures without data-driven customizations.' },
    { text: 'Learner Awareness', description: 'Learners unclear about specific areas to focus on for improvement.' }
  ];

  usingDipstickItems = [
    { text: 'Granular knowledge insights', description: 'Topic, Concept, and sub-concept level understanding for a group and for every learner.' },
    { text: 'Immediate feedback loop', description: 'Regular formative assessments enable rapid course corrections.' },
    { text: 'Targeted lesson planning', description: 'Trainers/Experts customize classess/activities based on specific group requirements.' },
    { text: 'Student empowerment', description: 'Clear visibility into strengths and areas for improvement.' }
  ];

  constructor() { }

  ngOnInit(): void {
  }
}