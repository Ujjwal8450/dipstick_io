import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { CookiePolicyComponent } from './components/cookie-policy/cookie-policy.component';

const routes: Routes = [
  { path: '', component: HomeComponent }, // The "Home" page
  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: 'terms-conditions', component: TermsConditionsComponent },
  { path: 'cookie-policy', component: CookiePolicyComponent },
  { path: '**', redirectTo: '' } // Redirect unknown links to Home
];

@NgModule({
  // scrollPositionRestoration: 'top' makes the page scroll up when navigating
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled',
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }