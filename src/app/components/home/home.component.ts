import { Component, ViewChild, AfterViewInit, OnDestroy  } from '@angular/core';
import { ContactComponent } from '../contact/contact.component';

declare const gtag: Function;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})


export class HomeComponent implements AfterViewInit, OnDestroy {

  // 1. Grab the Contact Component (which is a child of Home)
  @ViewChild(ContactComponent) contactComponent!: ContactComponent;

  private observer!: IntersectionObserver;

  private sections = [
    'home', 
    'learning-challenges', 
    'introduction', 
    'model', 
    'reports', 
    'implementation', 
    'analyze', 
    'case-study-1', 
    'case-study-ekl', 
    'about', 
    'faq', 
    'contact',
    'cookie-policy',
    'privacy-policy',
    'terms-conditions',
    'download-app',
    'slider',
    'footer'
  ];

  constructor() { }

  ngAfterViewInit(): void {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1 // Trigger when 50% of the section is visible
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          this.trackSectionView(sectionId);
        }
      });
    }, options);

    // Start watching all sections
    this.sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        this.observer.observe(element);
      }
    });
  }

  trackSectionView(sectionId: string) {
    // This tells Google: "User just visited /section-name"
    // This increases your Page View count in analytics
    gtag('event', 'page_view', {
      page_title: `Dipstick - ${sectionId}`,
      page_location: window.location.origin + '/' + sectionId,
      page_path: '/' + sectionId
    });
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  // 2. The function to open the modal (triggered by Hero button)
  openDemoPopup() {
    if (this.contactComponent) {
      this.contactComponent.openModal();
    }
  }

}