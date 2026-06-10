import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-case-study',
  templateUrl: './case-study.component.html',
  styleUrls: ['./case-study.component.css']
})
export class CaseStudyComponent implements OnInit {

  // This is the stats array
  stats = [
    {
      icon: 'database',
      value: '1,83,240',
      label: 'Performance Records'
    },
    {
      icon: 'users',
      value: '16,584',
      label: 'Unique Learners'
    },
    {
      icon: 'file-check',
      value: '833',
      label: 'Assessments Delivered'
    },
    {
      icon: 'book-open',
      value: '245',
      label: 'Courses Mapped'
    },
    {
      icon: 'building',
      value: '57',
      label: 'Departments'
    }
  ];

  // This is the testimonials array
  testimonials = [
    {
      name: 'Dr. Rohini Hongal',
      title: 'ECE Department, BVBCET, KLETU, Hubli',
      quote: 'At KLE Technological University, we have been using the Dipstick<sup>&reg;</sup> platform for subjects like Operating System and Embedded System Design, ARM Processor and Microcontroller Architecture and Programming. The Dipstick<sup>&reg;</sup> report helps to quickly analyse learners\' performance in course activities like post-tests, quizzes etc. It is instrumental in identifying the weak performance segment and helping them.',
    },
    {
      name: 'Dr Vijayalakshmi M',
      title: 'HOD, Centre for Engineering Education and Research, KLE Tech University',
      quote: 'The Dipstick<sup>&reg;</sup> reports provide great insights for learners and faculty. We can take appropriate measures to enhance learning and solve unclear concepts. Course instructors can schedule additional sessions to clarify doubts and work on problems that learners find complex.',
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}