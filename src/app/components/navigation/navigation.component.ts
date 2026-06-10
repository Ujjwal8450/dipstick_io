import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { DemoService } from '../../services/demo.service';
import { filter } from 'rxjs/operators';
@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent implements OnInit {

  @Input() scrolled: boolean = false;
  isOpen: boolean = false;

  // Tracks the ID of the section currently in view (default to home)
  activeSection: string = 'home';
  isHomePage: boolean = true;

  navItems = [
    { label: 'Home', href: '#home' },
    {
      label: 'Knowledge Analytics', href: '#learning-challenges',
      children: [
        { label: 'Introduction', href: '#introduction', hidden: true },
        { label: 'Dipstick<sup>&reg;</sup> Model', href: '#model' },
        { label: 'Reports', href: '#reports' },
        { label: 'Implementation', href: '#implementation' }
      ]
    },
    { label: 'Analyze Compliance', href: '#analyze' },
    {
      label: 'Case Study', href: '#case-study',
      children: [
        { label: 'Case Study-1', href: '#case-study-1' },
        { label: 'Case Study-2', href: '#analyze' },
        { label: 'Case Study-3', href: '#case-study-ekl' },
        // { label: 'Case Study-4', href: '#case-study-strategi' }

      ]
    },
    // { label: 'About', href: '#about' },
    { label: 'Contact Us', href: '#contact' },
  ];

  constructor(private demoService: DemoService, private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.isHomePage = (event.url === '/' || event.url.startsWith('/#'));
    });
  }

  ngOnInit() {
    // Check active section on load
    this.updateActiveSection(0);
  }

  triggerDemo() {
    this.closeMenu();
    this.demoService.triggerOpen();
  }

  scrollToSection(sectionId: string) {
    this.closeMenu();
    this.activeSection = sectionId;

    const scroll = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // 1. If we are already on the Home Page
    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      scroll();
    }
    // 2. If we are on a different page (Privacy, Terms, etc.)
    else {
      this.router.navigate(['/']).then(() => {
        // Wait a tiny bit for the page to render, then jump to section
        setTimeout(() => {
          scroll();
        }, 50);
      });
    }
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  closeMenu() {
    this.isOpen = false;
  }

  // 1. Helper to Check if Parent or Child is Active
  isActive(item: any): boolean {
    // Check if the item itself is active
    if (this.activeSection === item.href.substring(1)) {
      return true;
    }
    // Check if any of its children are active (Keeps Parent Highlighted)
    if (item.children) {
      return item.children.some((child: any) => this.activeSection === child.href.substring(1));
    }
    return false;
  }

  // Listen for scroll events to update the active section
  updateActiveSection(scrollTop: number) {
    const scrollPosition = scrollTop + 150;

    const checkLink = (href: string) => {
      const id = href.substring(1);
      const element = document.getElementById(id);
      if (element) {
        const top = element.offsetTop;
        const height = element.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          this.activeSection = id;
        }
      }
    };

    // Loop through all items
    for (const item of this.navItems) {
      // Check the Parent
      checkLink(item.href);

      // Check the Children (Crucial for Case Study-1 to work)
      if (item.children) {
        for (const child of item.children) {
          checkLink(child.href);
        }
      }
    }
  }

}