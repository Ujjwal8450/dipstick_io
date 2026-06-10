import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-executing-better',
  templateUrl: './executing-better.component.html',
  styleUrls: ['./executing-better.component.css']
})
export class ExecutingBetterComponent implements OnInit {

  // This is the steps array
  steps = [
    {
      number: '01',
      icon: 'file-text',
      title: 'Structure the lessons',
      description: 'Divide the knowledge space into topics, concepts and sub-concepts. Create multiple questions per sub-concept with difficulty levels.',
    },
    {
      number: '02',
      icon: 'database',
      title: 'Use an LMS to administer tests',
      description: 'Enter questions into the LMS with concept information. Define order, shuffling, and timing for each question/test.',
    },
    {
      number: '03',
      icon: 'users',
      title: 'Register learners for tests',
      description: 'Securely invite learners/groups to take tests. Conduct at specific times or leave open for flexible scheduling.',
    },
    {
      number: '04',
      icon: 'upload',
      title: 'Export test results',
      description: 'Auto-export data from LMS using APIs or manually export results as spreadsheets to upload to the platform.',
    },
    {
      number: '05',
      icon: 'trending-up',
      title: 'Visualization and Analysis',
      description: 'Administrators and learners can view and download comprehensive reports on the Dipstick<sup>&reg;</sup> platform.',
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}