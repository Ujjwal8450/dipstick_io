import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-vlsi-case-study',
  templateUrl: './vlsi-case-study.component.html',
  styleUrls: ['./vlsi-case-study.component.css']
})
export class VlsiCaseStudyComponent implements OnInit {

  // Data transcribed from the EKL-L1 Report Screenshot
  public trainingModules = [
    { id: 'T1', name: 'CA 001 - Energy and signal sources', score: '87.23%', records: 22 },
    { id: 'T2', name: 'CA 002 - KCL KVL', score: '100%', records: 22 },
    { id: 'T3', name: 'CA 003 - Thevenin\'s and Norton\'s theorem', score: '92.90%', records: 22 },
    { id: 'T4', name: 'CA 004 - Linearity and Reciprocity Theorem', score: '84.09%', records: 22 },
    { id: 'T5', name: 'CA 005 - Maximum power transfer theorem', score: '100%', records: 21 },
    { id: 'T6', name: 'CA 006 - Capacitors', score: '85.33%', records: 20 },
    { id: 'T7', name: 'CA 007 - RC Circuits', score: '93.33%', records: 3 },
    { id: 'T8', name: 'DP 001 - Conductors, Semiconductors', score: '86.04%', records: 22 },
    { id: 'T9', name: 'DP 002 - Doping', score: '70.81%', records: 21 },
    { id: 'T10', name: 'DP 003 - PN Junction', score: '81.07%', records: 20 },
    { id: 'T11', name: 'DP 004 - Theory of MOSFETs', score: '74.08%', records: 20 },
    { id: 'T12', name: 'DP-005 - Interpreting MOSFET Characteristics', score: '59.13%', records: 20 },
    { id: 'T13', name: 'FAB001 - CMOS Technology', score: '83.46%', records: 22 },
    { id: 'T14', name: 'FAB002 - Fabrication process steps 1', score: '100%', records: 22 },
    { id: 'T15', name: 'FAB003 - Fabrication process steps 2', score: '81.26%', records: 22 },
    { id: 'T16', name: 'CAD 001 - CMOS Inverter', score: '83.03%', records: 22 },
    { id: 'T17', name: 'CAD 003 - Digital Design Flow', score: '61.82%', records: 22 },
    { id: 'T18', name: 'CAD 004 - Schematic Fundamentals', score: '68.53%', records: 22 },
    { id: 'T19', name: 'CAD 005 - Standard Cell Layout', score: '81.90%', records: 20 },
    { id: 'T20', name: 'CAD 006 - Antenna Effect', score: '73.65%', records: 21 },
    { id: 'T21', name: 'CAD 007 - Electromigration', score: '43.08%', records: 19 },
    { id: 'T22', name: 'CAD 008 - Parasitics', score: '32.69%', records: 4 },
    { id: 'T23', name: 'CAD 009 - ESD Latch-up', score: '57.69%', records: 19 },
    { id: 'T24', name: 'CAD 012 - Antenna effect', score: '53.68%', records: 17 },
    { id: 'T25', name: 'Test-DRC UMC180', score: '26.39%', records: 2 },
    { id: 'T26', name: 'CA Assignment 1', score: '100%', records: 20 },
    { id: 'T27', name: 'CA Assignment 2', score: '100%', records: 10 },
    { id: 'T28', name: 'CA Assignment 3', score: '100%', records: 5 },
    { id: 'T29', name: 'DP Assignment 1', score: '100%', records: 5 },
    { id: 'T30', name: 'DP Assignment 2', score: '100%', records: 2 },
    { id: 'T31', name: 'DP Assignment 3', score: '100%', records: 2 },
    // { id: 'T32', name: 'DP Assignment 4', score: '100%', records: 2 },
    { id: 'T32', name: 'ElectrlQ 001 - Energy and Signal source', score: '60.42%', records: 2 },
    { id: 'T33', name: 'ElectrlQ 002 - Series Parallel Using Bulb', score: '40.00%', records: 1 },
    { id: 'T34', name: 'ElectrlQ 003 - Current and Voltage division', score: '32.50%', records: 2 },
    { id: 'T35', name: 'ElectrlQ 004 - Resistive Circuits, Tolerance', score: '20.00%', records: 2 },
    { id: 'T36', name: 'Trends and Opportunities in VLSI-Survey', score: '100%', records: 22 },
    { id: 'T37', name: 'ANA 002 - Shielding', score: '35.71%', records: 1 },
    { id: 'T38', name: 'ANA 001 - Matching', score: '43.33%', records: 2 },
    { id: 'T39', name: 'ANA 003 - Guard ring(A)', score: '54.55%', records: 2 }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  getScoreClass(status: string): string {
    switch (status) {
      case 'high': return 'bg-green-100 text-green-700 border-green-200';
      case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'critical': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  }

}