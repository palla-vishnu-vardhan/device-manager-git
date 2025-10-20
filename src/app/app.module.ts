import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser'; // ✅ MUST for root module
import { FormsModule } from '@angular/forms'; // ✅ Needed for ngModel
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { AppRoutingModule } from './app.routes';
import { PagesModule } from './pages/pages.module';
import { ComponentsModule } from './components/components.module';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';

@NgModule({
  declarations: [AppComponent, LoginComponent],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    PagesModule,
    ComponentsModule,
  ],
  providers: [provideHttpClient(withInterceptorsFromDi())],
  bootstrap: [AppComponent],
})
export class AppModule {}
