import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-learning-challenges',
  templateUrl: './learning-challenges.component.html',
  styleUrls: ['./learning-challenges.component.css']
})
export class LearningChallengesComponent implements OnInit {

  // This array holds the 4 points
  challenges = [
    { 
      title: 'Superficial Insights Eliminated', 
      text: 'Move beyond simple percentages to granular understanding of knowledge levels across topics and concepts.' 
    },
    { 
      title: 'Comprehensive Admin Feedback', 
      text: 'Insights into group performance, topics needing attention, and question quality for curriculum design.' 
    },
    { 
      title: 'Group-Level Analytics', 
      text: 'Map learner scores to understand group knowledge levels and dynamics for optimized course design.' 
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}