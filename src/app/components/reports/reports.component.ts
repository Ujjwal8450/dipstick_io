import { Component, OnInit } from '@angular/core';

interface Report {
  label: string;
  fileName: string;
}

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {

  learnerReports = [
    { title: 'Topic-level Report', description: 'Track performance across multiple tests and attempts' },
    { title: 'Concept-level Report', description: 'Identify specific concepts needing attention' },
    { title: 'Sub-concept-level Report', description: 'Granular analysis for targeted improvement' },
    { title: 'Bloom\'s Taxonomy', description: 'Understand depth of knowledge at each level' },
  ];

  facultyReports = [
    { title: 'Cumulative Reports', description: 'Overview of all participants\' performance' },
    { title: 'Division Reports', description: 'Compare performance across different sections' },
    { title: 'Concept Analysis', description: 'Identify topics requiring more attention' },
    { title: 'Question Analysis', description: 'Evaluate question quality and difficulty' },
    { title: 'Score Distribution', description: 'Visualize performance trends' },
    { title: 'University Reports', description: 'Institution-wide analytics' },
  ];

  activeMainCategory: 'individual' | 'faculty' = 'faculty';
  activeSubReport: Report | null = null;

  individualReportsList: Report[] = [
    { label: 'Topic-level Report', fileName: 'Topic-level-Report.png' },
    { label: 'Concept-level Report', fileName: 'Concept-level-Report.png' },
    { label: 'Sub-concept-level Report', fileName: 'Sub-concept-level-Report.png' },
    { label: 'Bloom’s Taxonomy Report', fileName: 'Blooms-Taxonomy-Report-1.png' }
  ];

  facultyReportsList: Report[] = [
    { label: 'Topic-level Cumulative Report', fileName: 'Topic-level-Cumulative-Report.png' },
    { label: 'Topic-level Report by Division', fileName: 'Topic-level-Report-by-Division.png' },
    { label: 'Concept-level Cumulative Report', fileName: 'Concept-level-Cumulative-Report.png' },
    { label: 'Concept-level Report by Division', fileName: 'Concept-level-Report-by-Division.png' },
    { label: 'Sub-concept-level Cumulative Report', fileName: 'Sub-concept-level-Cumulative-Report.png' },
    { label: 'Sub-concept-level Report by Division', fileName: 'Sub-concept-level-Report-by-Division.png' },
    { label: 'Question-level Report', fileName: 'Question-level-Report.png' },
    { label: 'Score Distribution Report', fileName: 'Score-Distribution-Report.png' },
    { label: 'Bloom’s Taxonomy Report', fileName: 'Blooms-Taxonomy-Report-2.png' },
    { label: 'Granular University-level Report', fileName: 'Granular-University-level-Report.png' }
  ];

  private readonly DEFAULT_FACULTY_REPORT_LABEL = 'Granular University-level Report';

  constructor() {}

  ngOnInit(): void {
    this.setMainCategory('faculty');
  }

  setMainCategory(category: 'individual' | 'faculty'): void {
    this.activeMainCategory = category;

    if (category === 'individual') {
      this.activeSubReport = this.individualReportsList[0];
    } else {
      this.activeSubReport =
        this.facultyReportsList.find(
          r => r.label === this.DEFAULT_FACULTY_REPORT_LABEL
        ) || this.facultyReportsList[this.facultyReportsList.length - 1];
    }
  }

  setSubReport(report: Report): void {
    this.activeSubReport = report;
  }

}
