import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-introduction',
  templateUrl: './introduction.component.html',
  styleUrls: ['./introduction.component.css']
})
export class IntroductionComponent implements OnInit {

  // This is the problems array
  problems = [
    {
      icon: 'target',
      title: 'Superficial insights',
      description: 'Standard scores don\'t provide granular insights into knowledge levels on each topic or concept.',
    },
    {
      icon: 'cpu',
      title: 'Lack of layers of knowledge/skill',
      description: 'Existing tests cannot identify where on Bloom\'s taxonomy a learner fails, leading to superficial learning.',
    },
    {
      icon: 'users',
      title: 'No feedback for administrator',
      description: 'Evaluations don\'t offer insights into group performance or contribute to curriculum design.',
    },
    {
      icon: 'trending-down',
      title: 'Limited to individual-level analytics',
      description: 'Lack of ability to map scores to understand group knowledge levels and dynamics.',
    },
    {
      icon: 'book-open',
      title: 'Summative assessments',
      description: 'Tests are given at the end of term with focus on evaluation, not improvement during learning.',
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}