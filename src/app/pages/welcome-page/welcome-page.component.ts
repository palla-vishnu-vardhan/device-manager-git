import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ConfigService } from '../../services/config.sevice';

@Component({
  selector: 'app-welcome-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './welcome-page.component.html',
  styleUrl: './welcome-page.component.scss',
})
export class WelcomePageComponent implements OnInit, OnDestroy {
  constructor(private _router: Router, public configService: ConfigService) {}

  public config = [
    {
      section: 'configure',
      label: 'Configure',
      subtitle: 'Setup the baseline configurations to operate the platform',
      icon: 'fas fa-cog',
      children: [
        {
          label: 'LAN Configuration',
          key: 'lanConfiguration',
          desc: 'Create and manage device templates.',
          icon: 'fa-network-wired',
          route: 'p/lanConfiguration',
          parent: 'configure'
        },
        {
          label: 'Wifi Configuration',
          key: 'wifiConfiguration',
          desc: 'Define global parameters and defaults.',
          icon: 'fa-wifi',
          route: 'p/work-in-progress',
          parent: 'configure'
        },
        {
          key: 'manageSources',
          label: 'Manage Sources',
          desc: 'Configure working hours and shift patterns.',
          icon: 'fa-inbox',
          route: 'p/manageSources',
          parent: 'configure'
        },
        {
          label: 'Manage Targets',
          key: 'manageTargets',
          desc: 'Units of measurement mapping and symbols.',
          icon: 'fa-upload',
          route: 'p/work-in-progress',
          parent: 'configure'
        },
      ],
    },
    {
      section: 'view',
      label: 'View',
      icon: 'fas fa-eye',
      subtitle: 'Access starts with the user. Manage users, roles and groups.',
      children: [
        {
          label: 'Data Status',
          key: 'dataStatus',
          desc: 'Define global parameters and defaults.',
          icon: 'fa-arrow-down-short-wide',
          route: 'p/work-in-progress',
          parent: 'view'
        },
        {
          label: 'Health',
          key: 'health',
          desc: 'Configure working hours and shift patterns.',
          icon: 'fa-hospital',
          route: 'p/work-in-progress',
          parent: 'view'
        },
        {
          label: 'Logs',
          key: 'logs',
          desc: 'Units of measurement mapping and symbols.',
          icon: 'fa-align-left',
          route: 'p/work-in-progress',
          parent: 'view'
        },
      ],
    },
  ];

  flipCard() {
    const cardInner = document.getElementById('cardInner');
    console.log('Flipped', cardInner);
    cardInner!.classList.toggle('flipped');
  }

  ngOnInit(): void {
    const mainSideBar = document.getElementById('main-side-bar');
    if (mainSideBar) {
      mainSideBar.style.display = 'none';
    }
    const breadCrumbId = document.getElementById('breadcrumb-stepper');
    if (breadCrumbId) {
      breadCrumbId.style.display = 'none';
    }
    document.body.style.setProperty('--sideBarWidth', 'calc(100vw - 100%)');
  }

  navigateTo(page: any) {
    this.configService.breadcrumdSubscriber.next([{ label: page.label, route: page.route, key: page.key, parent: page.parent }]);
    this._router.navigate([page.route]);
  }

  ngOnDestroy(): void {
    const mainSideBar = document.getElementById('main-side-bar');
    if (mainSideBar) {
      mainSideBar.style.display = 'block';
    }
    const breadCrumbId = document.getElementById('breadcrumb-stepper');
    if (breadCrumbId) {
      breadCrumbId.style.display = 'block';
    }
    document.body.style.setProperty('--sideBarWidth', 'calc(100vw - 80%)');
  }
}
