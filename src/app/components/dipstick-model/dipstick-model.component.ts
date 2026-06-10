import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dipstick-model',
  templateUrl: './dipstick-model.component.html',
  styleUrls: ['./dipstick-model.component.css']
})
export class DipstickModelComponent implements OnInit {

  // This is the features array
  features = [
    {
      icon: 'refresh-cw',
      title: 'Formative assessments',
      description: 'Dipstick<sup>&reg;</sup> uses formative assessments to evaluate a learner\'s understanding of the topics at short regular intervals.',
    },
    {
      icon: 'layers',
      title: 'Knowledge levels',
      description: 'Helps in understanding learners\' critical thinking and metacognitive skills, showing the depth of understanding of any concept.',
    },
    {
      icon: 'message-square',
      title: 'Administrator feedback',
      description: 'Enables administrator to get an overall assessment at individual, group, and class levels with granular insights.',
    },
    {
      icon: 'grid',
      title: 'Various levels of granularity',
      description: 'Analyses and visualises knowledge at multiple levels: topics, concepts, sub-concepts, groups, gender, and more.',
    },
    {
      icon: 'award',
      title: 'Bloom\'s Taxonomy',
      description: 'Identifies knowledge levels based on the six-level globally accepted standard with in-built capabilities.',
    },
    {
      icon: 'book-open',
      title: 'Flipped classroom',
      description: 'Especially useful for institutions using flipped classroom approach with pre-class assessments.',
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}