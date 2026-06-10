import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';

import { LucideAngularModule, Menu, X, ArrowRight, TrendingUp, BarChart, User, Users, AlertCircle, BookOpen, Cpu, Target, TrendingDown, CheckCircle, Layers, MessageSquare, Grid, Award, RefreshCw, CheckSquare, PieChart, FileText, Database, Upload, Quote, Building, FileCheck, Lightbulb, Repeat, Briefcase, GraduationCap, MapPin, Phone, Mail, Globe, MessageCircle, ChevronLeft, ChevronRight, ChevronsUpDown, Check, Linkedin, Twitter, Facebook, Instagram, Smartphone, Bell, Zap, ChevronDown, ClipboardCheck, ListChecks, Activity, Bot, Monitor, ShieldCheck } from 'lucide-angular';
import { NavigationComponent } from './components/navigation/navigation.component';
import { HeroComponent } from './components/hero/hero.component';
import { IntroductionComponent } from './components/introduction/introduction.component';
import { DipstickModelComponent } from './components/dipstick-model/dipstick-model.component';
import { ReportsComponent } from './components/reports/reports.component';
import { ExecutingBetterComponent } from './components/executing-better/executing-better.component';
import { CaseStudyComponent } from './components/case-study/case-study.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { BeforeAfterSliderComponent } from './components/before-after-slider/before-after-slider.component';
import { LearningChallengesComponent } from './components/learning-challenges/learning-challenges.component';
import { FooterComponent } from './components/footer/footer.component';
import { DownloadAppComponent } from './components/download-app/download-app.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { CookiePolicyComponent } from './components/cookie-policy/cookie-policy.component';
import { HomeComponent } from './components/home/home.component';
import { AppRoutingModule } from './app-routing.module';
import { FaqComponent } from './components/faq/faq.component';
import { AnalyzeComplianceComponent } from './components/analyze-compliance/analyze-compliance.component';
import { VlsiCaseStudyComponent } from './components/vlsi-case-study/vlsi-case-study.component';
import { StrategiCaseStudyComponent } from './components/strategi-case-study/strategi-case-study.component';
@NgModule({
  declarations: [
    AppComponent,
    NavigationComponent,
    HeroComponent,
    IntroductionComponent,
    DipstickModelComponent,
    ReportsComponent,
    ExecutingBetterComponent,
    CaseStudyComponent,
    AboutComponent,
    ContactComponent,
    BeforeAfterSliderComponent,
    LearningChallengesComponent,
    DownloadAppComponent,
    FooterComponent,
    PrivacyPolicyComponent,
    TermsConditionsComponent,
    CookiePolicyComponent,
    HomeComponent,
    FaqComponent,
    AnalyzeComplianceComponent,
    VlsiCaseStudyComponent,
    StrategiCaseStudyComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    LucideAngularModule.pick({
      Menu,
      X,
      ArrowRight,
      TrendingUp,
      BarChart,
      User,
      Users,
      AlertCircle,
      BookOpen,
      Cpu,
      Target,
      TrendingDown,
      CheckCircle,
      Layers,
      MessageSquare,
      Grid,
      Award,
      RefreshCw,
      CheckSquare,
      PieChart,
      FileText,
      Database,
      Upload,
      Quote,
      Building,
      FileCheck,
      Lightbulb,
      Repeat,
      Briefcase,
      GraduationCap,
      MapPin,
      Phone,
      Mail,
      Globe,
      MessageCircle,
      ChevronLeft,
      ChevronRight,
      ChevronsUpDown,
      Check,
      Linkedin,
      Twitter,
      Facebook,
      Instagram,
      Smartphone,
      Bell,
      Zap,
      ChevronDown,
      ClipboardCheck,
      ListChecks,
      Activity,
      Bot,
      Monitor,
      ShieldCheck
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
