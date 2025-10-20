import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { ConfigService } from '../../services/config.sevice';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  private http = inject(HttpClient);
  constructor(public _routes: Router, public cfg: ConfigService) {}
  ngOnInit(): void {
    this.cfg.getMenus().subscribe({
      next: (m) => {
        this.menus = m;
        this.menus = m;
        console.log('menus loaded', m);
      },
      error: (err) => console.error('menus load failed', err),
    });
    this.menus = [
      {
        section: 'welcome',
        key: 'configure',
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
          },
          {
            label: 'Wifi Configuration',
            key: 'wifiConfiguration',
            desc: 'Define global parameters and defaults.',
            icon: 'fa-wifi',
            route: 'p/work-in-progress',
          },
          {
            key: 'manageSources',
            label: 'Manage Sources',
            desc: 'Configure working hours and shift patterns.',
            icon: 'fa-inbox',
            route: 'p/manageSources',
          },
          {
            label: 'Manage Targets',
            key: 'manageTargets',
            desc: 'Units of measurement mapping and symbols.',
            icon: 'fa-upload',
            route: 'p/work-in-progress',
          },
        ],
      },
      {
        section: 'access',
        label: 'View',
        key: 'view',
        icon: 'fas fa-eye',
        subtitle:
          'Access starts with the user. Manage users, roles and groups.',
        children: [
          {
            label: 'Data Status',
            key: 'dataStatus',
            desc: 'Define global parameters and defaults.',
            icon: 'fa-arrow-down-short-wide',
            route: 'p/work-in-progress',
          },
          {
            label: 'Health',
            key: 'health',
            desc: 'Configure working hours and shift patterns.',
            icon: 'fa-hospital',
            route: 'p/work-in-progress',
          },
          {
            label: 'Logs',
            key: 'logs',
            desc: 'Units of measurement mapping and symbols.',
            icon: 'fa-align-left',
            route: 'p/work-in-progress',
          },
        ],
      },
    ];
    this.cfg.breadcrumdSubscriber.subscribe((steps: any) => {
      this.activeMenu['key'] = steps[0]?.parent || 'configure';
      this.activeChild = {
        key: steps[0]?.key || '',
        label: steps[0]?.label || '',
      };
      console.log('breadcrumb steps updated', this.activeChild);
    });
  }
  public activeMenu = { key: 'configure', label: 'Configure' };
  public activeChild = { key: '', label: '' };
  public sideBarStateOpened = true;
  public breadCrumbSteps = [
    { label: 'Home', url: 'p/home' },
    { label: 'Configure', url: 'p/mainPage' },
    { label: this.activeChild.label, url: '' },
  ];
  public menus: any;

  toggleMenu(menu: any): void {
    const menuKey = menu.key.toLowerCase();
    if (this.activeMenu.key === menuKey) {
      this.activeMenu.key = '';
      this.activeChild.key = '';
    } else {
      this.activeMenu = menu;
      const clickedMenu = this.menus.find((menu: any) => menu.key === menuKey);
      if (!clickedMenu?.children?.length) {
        this.activeChild.key = '';
      }
      this.breadCrumbSteps = [
        { label: 'Home', url: 'p/home' },
        { label: 'Configure', url: 'p/mainPage' },
        { label: this.activeMenu.label, url: '' },
      ];
    }
    if (menu.route) {
      this._routes.navigate([`${menu.route}`]);
    }
  }

  toggleSideBar() {
    try {
      this.sideBarStateOpened = !this.sideBarStateOpened;
      if (this.sideBarStateOpened) {
        document.body.style.setProperty('--sideBarWidth', 'calc(100vw - 80%)');
      } else {
        document.body.style.setProperty('--sideBarWidth', '3rem');
      }
    } catch (error) {
      console.error('Error toggling sidebar:', error);
    }
  }
  selectChild(menu: any, child: any): void {
    this.activeMenu = menu;
    this.activeChild = child;
    if (child.route) {
      this._routes.navigate([`${child.route}`]);
    }
    this.breadCrumbSteps = [
      { label: 'Home', url: 'p/home' },
      { label: 'Configure', url: 'p/mainPage' },
      { label: this.activeChild.label, url: '' },
    ];
  }

  isMenuActive(menuKey: string, children: any[]): boolean {
    return (
      this.activeMenu.key === menuKey ||
      children?.some((child) => child.key === this.activeChild.key)
    );
  }
  logout() {
    this._routes.navigate(['login']);
  }

  toggleDropdown() {
    const dropdown = document.getElementById('dropdownMenu');
    dropdown!.style.display =
      dropdown!.style.display === 'block' ? 'none' : 'block';
  }
}
