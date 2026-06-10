import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {

  // Tracks which question is open. 'null' means all are closed.
  openIndex: number | null = 0;

  faqs = [
    {
      question: "What is the core philosophy behind the Dipstick<sup>&reg;</sup> model?",
      answer: "The Dipstick<sup>&reg;</sup> model is a continuous, formative assessment software designed to measure knowledge retention rather than just test scores. It shifts the focus from 'evaluation of learning' to 'assessment for learning,' using granular data to identify and close knowledge gaps in real-time."
    },
    // {
    //   question: "How is Dipstick® different from traditional LMS quizzes?",
    //   answer: "Traditional LMS quizzes focus on summative grading (pass/fail). Dipstick® is a formative assessment platform that focuses on identifying specific learning gaps. It provides granular insights at the topic, concept, and sub-concept levels, mapping performance directly to Bloom's Taxonomy."
    // },
    // {
    //   question: "Is the platform effective for modern pedagogies like Flipped Classrooms?",
    //   answer: "Absolutely. Dipstick® empowers Flipped Classrooms by enabling pre-class assessments. Faculty can analyze the cohort's understanding profile before the session begins, allowing them to tailor their instruction to focus specifically on the identified weak areas."
    // },
    {
      question: "How does it help improve student performance?",
      answer: "It moves beyond pass/fail metrics to reveal exactly why a student is struggling. By identifying specific gaps-such as knowing the theory but failing to apply it. Administrator can provide precise, targeted support to boost performance immediately."
    },
    {
      question: "Can I integrate Dipstick<sup>&reg;</sup> with my existing Learning Management System (LMS)?",
      answer: "Yes. Dipstick<sup>&reg;</sup> is designed to work alongside your current LMS. You can define questions and lesson structures in your LMS, and Dipstick<sup>&reg;</sup> handles the advanced visualization and deep analytics that most LMS platforms lack."
    },
    {
      question: "Is the student data secure?",
      answer: "Data security is our top priority. We use enterprise-grade encryption for all institutional and learner data, strictly adhering to global privacy standards to ensure your information remains confidential and protected."
    },
    // {
    //   question: "What level of analytical granularity is available for administrators?",
    //   answer: "The system scales from individual learner diagnostics up to institutional analytics. Administrators can access cumulative reports across divisions, departments, and courses, enabling them to track longitudinal performance trends and standardize learning outcomes university-wide."
    // },
    // {
    //   question: "How does the platform utilize Bloom's Taxonomy for deeper analysis?",
    //   answer: "Dipstick® goes beyond standard grading by mapping questions to Bloom's Taxonomy levels. This allows the system to determine if a learner is merely 'remembering' facts or capable of 'applying' and 'analyzing' concepts, revealing the true cognitive depth of their understanding."
    // },
    {
      question: "How can I request a demo for my institution?",
      answer: "Getting started is easy. Simply click the 'Request a Demo' button or use the 'Contact Us' form below. Our team will coordinate a personalized walkthrough tailored to your institution’s specific needs."
    }
  ];

  toggle(index: number) {
    // If clicking the currently open question, close it. Otherwise, open the clicked one.
    this.openIndex = this.openIndex === index ? null : index;
  }
}