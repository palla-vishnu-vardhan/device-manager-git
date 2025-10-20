import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from '../login/login.component';
import { PagesComponent } from './pages.component';
import { HomeComponent } from './home/home.component';
import { NgModule } from '@angular/core';
import { ConfigureComponent } from './configure/configure.component';
import { ManageUploadersComponent } from './inventory/manage-uploaders/manage-uploaders.component';
import { ManageInstrumentsComponent } from './inventory/manage-instruments/manage-instruments.component';
import { WelcomePageComponent } from './welcome-page/welcome-page.component';
import { InProgressPageComponent } from './in-progress-page/in-progress-page.component';
import { LandingComponent } from './landing/landing.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: 'home', component: LandingComponent },
      { path: 'configure', component: HomeComponent },
      { path: 'configure/:ip', component: LandingComponent },
      { path: 'mainPage', component: WelcomePageComponent },
      { path: 'lanConfiguration', component: ConfigureComponent },
      { path: 'wifiConfiguration', component: ConfigureComponent },
      { path: 'manageSources', component: ManageInstrumentsComponent },
      { path: 'manageTargets', component: ManageUploadersComponent },
      { path: 'work-in-progress', component: InProgressPageComponent },
    ],
  },
];

@NgModule({
  imports: [
    RouterModule.forChild(
      routes
    )],
  exports: [RouterModule],
  declarations: [],
})
export class PagesRoutingModule { }
