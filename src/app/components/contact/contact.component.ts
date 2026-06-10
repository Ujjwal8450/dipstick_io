import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subscription } from 'rxjs';
import { DemoService } from '../../services/demo.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit, OnDestroy {

  @Input() isHiddenMode: boolean = false;

  triggerDemo() {
  this.demoService.triggerOpen();
}

  showModal = false;
  isSubmitting = false;
  isSuccess = false;

  private subscription!: Subscription;

  formData = {
    name: '',
    email: '',
    organization: '',
    message: ''
  };

  constructor(private demoService: DemoService) { }

  ngOnInit(): void {
    if (this.isHiddenMode) {
      this.subscription = this.demoService.openModal$.subscribe(() => {
        this.openModal();
      });
    }
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  openModal() {
    this.showModal = true;
    this.isSuccess = false;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.showModal = false;
    document.body.style.overflow = 'auto';
  }

  // --- UNIVERSAL EMAIL VALIDATOR ---
  private isValidEmail(email: string): boolean {
    if (!email) return false;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,12}$/;
    if (!emailPattern.test(email)) {
      return false;
    }
    if (email.includes('..') || email.startsWith('.') || email.endsWith('.')) {
      return false;
    }
    return true;
  }

  submitForm(form?: NgForm) {
    if (form && form.invalid) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      return;
    }

    if (!this.formData.name || !this.formData.organization) {
      alert('Please fill in all required fields.');
      return;
    }

    // CALL THE UPDATED CHECK
    if (!this.isValidEmail(this.formData.email)) {
      // This alert will now trigger for your long gibberish email
      alert('Please enter a valid email address.');
      return;
    }

    this.isSubmitting = true;

    // 3. Send Data
    fetch("https://formsubmit.co/ajax/hello@eklakshya.com", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        Name: this.formData.name,
        Email: this.formData.email,
        Organization: this.formData.organization,
        Message: this.formData.message,
        _cc: this.formData.email,
        _captcha: "false",
        _subject: "New Demo Request - Dipstick® Website",
        _template: "table"
      })
    })
      .then(response => response.json())
      .then(data => {
        this.isSubmitting = false;
        this.isSuccess = true;
        // this.closeModal();
        // alert("Thank you! Your request has been sent successfully.");

        this.formData = {
          name: '',
          email: '',
          organization: '',
          message: ''
        };

        if (form) {
          form.resetForm();
        }
      })
      .catch(error => {
        console.error("Error submitting form:", error);
        this.isSubmitting = false;
        alert("Something went wrong. Please try again.");
      });
  }
}