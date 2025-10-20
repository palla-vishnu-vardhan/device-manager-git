import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesComponent } from './pages.component';
import { HomeComponent } from './home/home.component';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PagesRoutingModule } from './pages.routes';
import { ConfigureComponent } from './configure/configure.component';
import { ManageInstrumentsComponent } from './inventory/manage-instruments/manage-instruments.component';
import { ManageUploadersComponent } from './inventory/manage-uploaders/manage-uploaders.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { ComponentsModule } from '../components/components.module';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { EchartComponent } from '../components/echart/echart.component';

@NgModule({
  declarations: [
    PagesComponent,
    HomeComponent,
    ConfigureComponent,
    ManageInstrumentsComponent,
    ManageUploadersComponent,
  ],
  imports: [CommonModule, RouterOutlet, FormsModule, PagesRoutingModule,
    NgSelectModule, ComponentsModule, NgbTooltipModule, EchartComponent],
})
export class PagesModule {}
