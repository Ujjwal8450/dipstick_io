import { Component, ViewChild, OnInit, HostListener } from '@angular/core';
import { NavigationComponent } from './components/navigation/navigation.component';
import { ContactComponent } from './components/contact/contact.component';
import { DemoService } from './services/demo.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  scrolled = false;
  @ViewChild('nav') navigationComponent!: NavigationComponent;
  @ViewChild(ContactComponent) contactComponent!: ContactComponent;

  // @HostListener('window:scroll', [])
  // onWindowScroll() {
  //   this.scrolled = window.scrollY > 50;
  // }

  // openDemoPopup() {
  //   if (this.contactComponent) {
  //     this.contactComponent.openModal();
  //   }
  // }


  constructor(
    private router: Router,
    private demoService: DemoService
  ) {}

  ngOnInit() {
    // This listens for the "Request Demo" button click from Hero
    this.demoService.openModal$.subscribe(() => {
      this.openDemoPopup();
    });

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      window.scrollTo(0, 0);
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // 1. Get current scroll position from the browser window
    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    // 2. Update the "Scrolled" flag
    this.scrolled = scrollTop > 50;

    // 3. Update the Navigation Component
    if (this.navigationComponent) {
      this.navigationComponent.updateActiveSection(scrollTop);
    }
  }
  
  openDemoPopup() {
    if (this.contactComponent) {
      this.contactComponent.openModal();
    }
  }
}
