import { Component } from '@angular/core';

@Component({
  selector: 'app-configure',
  templateUrl: './configure.component.html',
  styleUrls: ['./configure.component.scss'],
})
export class ConfigureComponent {
  rows: any = [
    {
      interfaceName: 'LAN 1',
      staticIp: '10.0.0.1/24',
      gateway: '10.0.0.254',
      dns1: '',
      dns2: '',
    },
    {
      interfaceName: 'LAN 2',
      staticIp: '192.168.1.1/24',
      gateway: '192.168.1.254',
      dns1: '',
      dns2: '',
    },
  ];

  addRow() {
    this.rows.push({
      interfaceName: '',
      staticIp: '',
      gateway: '',
      dns1: '',
      dns2: '',
    });
  }

  saveRow() {
    console.log('Row saved:', this.rows);
  }

  removeRow(i: number) {
    this.rows.splice(i, 1);
  }
}
