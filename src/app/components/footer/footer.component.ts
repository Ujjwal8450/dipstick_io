import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  scrollToSection(sectionId: string) {

    // Helper: Scroll using native API (This respects your CSS scroll-margin-top)
    const scroll = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };

    // Logic: If on Home, scroll immediately. If elsewhere, go Home first.
    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      scroll();
    } else {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => {
          scroll();
        }, 50);
      });
    }
  }

}
