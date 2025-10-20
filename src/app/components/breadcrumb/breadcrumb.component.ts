import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ConfigService } from '../../services/config.sevice';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
})
export class BreadcrumbComponent {
  constructor(private _router: Router, public configService: ConfigService) {
    this.configService.breadcrumdSubscriber.subscribe((steps: any) => {
      this.steps = [  { label: 'Home', url: 'p/home' },{ label: 'Configure', url: 'p/mainPage' }, ...steps];
    });
  }
  @Input() steps: any;
  
  
  navigateTo(page: string) {
    this._router.navigate([page]);
  }
}
