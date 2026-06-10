import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-analyze-compliance',
  templateUrl: './analyze-compliance.component.html',
  styleUrls: ['./analyze-compliance.component.css']
})
export class AnalyzeComplianceComponent implements OnInit {

  // Table Data from PPT (Slide 4)
  complianceData = [
    {
      serial: 'S1',
      name: 'Survey - Monitoring & Tracking [Dec 2025]',
      score: '58.57%',
      records: 10
    },
    {
      serial: 'S2',
      name: 'Survey - Monitoring & Tracking [Jan 2026]',
      score: '70.00%',
      records: 10
    }
  ];

  // The 14-Point Checklist
  checklistPoints = [
    "Production plans and schedules are updated and met for the review period.",
    "Standard operating procedures (SOPs) are documented, accessible, and followed on the shop floor.",
    "Preventive maintenance for machines and utilities is completed as per schedule, with records updated.",
    "Critical equipment uptime and breakdown data are monitored and within target limits.",
    "Incoming raw materials meet quality specifications, with proper inspection and traceability.",
    "In‑process quality checks are performed at defined stages and non‑conformities are recorded and analyzed.",
    "Finished goods pass final quality inspection and defect/rejection rates are within acceptable limits.",
    "Workplace safety practices (PPE usage, guarding, lockout–tagout, emergency exits) are implemented and audited.",
    "5S/housekeeping standards (sort, set in order, shine, standardize, sustain) are maintained in all work areas.",
    "Inventory of raw materials, WIP, and finished goods is controlled and aligns with defined norms.",
    "Operator training and skill matrices are updated; new or transferred operators are trained on relevant SOPs.",
    "Production, quality, and downtime data are captured accurately and reviewed for continuous improvement.",
    "Environmental compliance (waste disposal, emissions, spills, energy usage) meets regulatory and internal standards.",
    "Corrective and preventive actions (CAPA) from previous audits or incidents are implemented and verified for effectiveness."
  ];

  constructor() { }

  ngOnInit(): void {
  }
}