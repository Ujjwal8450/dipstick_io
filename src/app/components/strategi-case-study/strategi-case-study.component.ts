import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-strategi-case-study',
  templateUrl: './strategi-case-study.component.html',
  styleUrls: ['./strategi-case-study.component.css']
})
export class StrategiCaseStudyComponent implements OnInit {

  // Metrics for "Exhibition Readiness" (Eligibility Criteria)
  readinessMetrics = [
    { 
      category: 'Technical Specs', 
      desc: 'Gantry Robots & CNC Tending knowledge', 
      score: 94, 
      color: 'bg-blue-600' 
    },
    { 
      category: 'Demo Proficiency', 
      desc: 'Live product simulation skills', 
      score: 88, 
      color: 'bg-cyan-500' 
    },
    { 
      category: 'Competitor Intel', 
      desc: 'Vs. global automation brands', 
      score: 82, 
      color: 'bg-indigo-500' 
    },
    { 
      category: 'Lead Qualification', 
      desc: 'Identifying high-value prospects', 
      score: 90, 
      color: 'bg-emerald-500' 
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}