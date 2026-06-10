import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { DemoService } from '../../services/demo.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit {

  @Output() openDemoModal = new EventEmitter<void>();

  constructor(private demoService: DemoService) { }

  ngOnInit(): void {
  }

  triggerDemo() {
    this.demoService.triggerOpen();
  }

  public animatedLogos: number[] = [1, 2, 3, 4, 5];

  scrollToContact() {
    const element = document.getElementById('contact');
    if (element) {
      // REPLACE the calculation logic with this single line:
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Inside HeroComponent class

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      // REPLACE the calculation logic with this single line:
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

}
