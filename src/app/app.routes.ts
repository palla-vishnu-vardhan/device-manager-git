import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  {
    path: 'p',
    loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule),
  },

];
@NgModule({
  imports: [
    RouterModule.forRoot(
      routes,
      { useHash: true },
    )],
  exports: [RouterModule],
  declarations: [],
})
export class AppRoutingModule { }
