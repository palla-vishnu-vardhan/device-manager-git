import {
  Component,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as echarts from 'echarts';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
})
export class LandingComponent implements AfterViewInit, OnDestroy {
  @ViewChild('barChart', { static: false })
  barChartRef!: ElementRef<HTMLDivElement>;
  constructor(public _route: Router) {

  }
  private chart?: echarts.ECharts;

  devices = [
    { status: 'offline', ip: '192.168.8.122', boardVersion: '1.5' },
    { status: 'offline', ip: '192.168.8.141', boardVersion: '1.2' },
    { status: 'offline', ip: '192.168.8.117', boardVersion: '1.2' },
    { status: 'online', ip: '192.168.8.101', boardVersion: '1.2' },
    { status: 'offline', ip: '192.168.1.139', boardVersion: '1.4' },
    { status: 'offline', ip: '192.168.8.130', boardVersion: '1.3' },
    { status: 'offline', ip: '192.168.8.124', boardVersion: null },
  ];

  private statusIconMap: Record<string, string> = {
    online: 'assets/icons/discontinued_devices.svg', // adjust if you have specific online icon
    offline: 'assets/icons/offline_devices.svg',
    discontinued: 'assets/icons/discontinued_devices.svg',
  };

  getStatusIcon(status: string): string {
    return this.statusIconMap[status] || 'assets/icons/offline_devices.svg';
  }

  loading = false;
  filterIp = ''; // if you also want an input filter, reuse previous version

  totalRows = 2056;

  get filteredDevices() {
    const q = this.filterIp.trim();
    if (!q) return this.devices;
    return this.devices.filter((d) =>
      d.ip.toLowerCase().includes(q.toLowerCase())
    );
  }

  onRefresh() {
    this.loading = true;
    // TODO: replace with real HTTP call
    setTimeout(() => {
      this.loading = false;
    }, 800);
  }
  onTagConfigure() {
    /* open side panel / dialog */
  }
  onDeviceUpgrade() {
    /* navigate to upgrade flow */
  }

  kpis = [
    {
      key: 'attention',
      label: 'Attention Required',
      value: 0,
      icon: 'fa-solid fa-triangle-exclamation',
      color: '#f59e0b',
    },
    {
      key: 'online',
      label: 'Online Devices',
      value: 604,
      icon: 'fa-solid fa-wifi',
      color: '#16a34a',
    },
    {
      key: 'offline',
      label: 'Offline Devices',
      value: 1452,
      asset_icon: 'offline_devices',
      color: '#ef4444',
    },
    {
      key: 'discontinued',
      label: 'Discontinued Devices',
      value: 29,
      asset_icon: 'discontinued_devices',
      color: '#6b7280',
    },
  ];

  // trackBy functions for template performance
  trackKpi(index: number, item: { key: string }) {
    return item.key;
  }
  trackDevice(index: number, item: { ip: string }) {
    return item.ip;
  }

  tableActions(action: any, rowData: any) {
    try {
      console.log('Table actions clicked', action, rowData);
      if (action === 'settings') {
        this._route.navigate(['/p/mainPage'], { queryParams: { ip: rowData.ip } });
      }
    } catch (error) {
      console.error('Error in tableActions:', error);
    }
  }

  ngAfterViewInit(): void {
    this.chart = echarts.init(this.barChartRef.nativeElement);

    const option: echarts.EChartsOption = {
      title: {},
      tooltip: {
        trigger: 'item',
      },
     legend: {
    type: 'scroll',              // 👈 Enables scrolling
    orient: 'horizontal',        // or 'vertical' if you want stacked
    bottom: 0,                   // move legend to bottom
    pageIconSize: 10,            // optional - adjust pagination arrows size
    pageIconColor: '#555',
    pageTextStyle: { color: '#555' },
    textStyle: { fontSize: 13 },
  },
      series: [
        {
          name: 'Access From',
          type: 'pie',
          radius: '50%',
          data: [
            { value: 0, name: 'Attention Required' },
            { value: 604, name: 'Online Devices' },
            { value: 1452, name: 'Offline Devices' },
            { value: 29, name: 'Discontinued Devices' },
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    };

    this.chart.setOption(option);

    // Handle responsive resize
    new ResizeObserver(() => this.chart?.resize()).observe(
      this.barChartRef.nativeElement
    );
  }

  ngOnDestroy(): void {
    this.chart?.dispose();
  }
}
