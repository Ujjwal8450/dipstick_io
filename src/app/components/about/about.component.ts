import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  highlights = [
    {
      icon: 'bar-chart', // to represent analytics
      text: 'Granular knowledge analysis across topics, concepts, and sub-concepts for deep learning insights.',
    },
    {
      icon: 'layers', // Represents levels/taxonomy
      text: 'Built-in Bloom’s Taxonomy integration to measure critical thinking and metacognitive skills.',
    },
    {
      icon: 'refresh-cw', // Represents continuous/formative
      text: 'Continuous formative assessments that turn regular testing into a powerful learning process.',
    },
    {
      icon: 'users', // Represents faculty/group connection
      text: 'Actionable feedback for faculty to customize lesson plans based on group performance trends.',
    },
  ];

  // Stats reflecting the Platform's Impact
  stats = [
    { value: '3,00,000+', label: 'Records' },
    { value: '25,000+', label: 'Unique Users' },
    { value: '2,500+', label: 'Assessment/Servey Conducted' },
    // { value: '500+', label: 'Courses Mapped' },
    // { value: '200+', label: 'Departments' },
    // { value: '11+', label: 'departments onboarded' },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}