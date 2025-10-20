import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-manage-instruments',
  templateUrl: './manage-instruments.component.html',
  styleUrl: './manage-instruments.component.scss',
})
export class ManageInstrumentsComponent implements OnInit {
  assets: any = [];
  showForm = false;
  eachInstrument: any = {};

  currentStep = 1;

  instrumentObj = {
    sourceName: null,
    communicationType: null,
    source: null,
    pollingFreqType: null,
    pollingValue: null,
    comPort: null,
    baudRate: null,
    stopBits: null,
    byteSize: null,
    parity: null,
    timeout: null,
    host: null,
    port: null,
  };
  protocolObj = {
    protocolName: null,
    communicationType: null,
    protocolSelection: null,
    pollingFreqType: null,
    pollingValue: null,
    modbusSettings: {
      startTotal: null,
      registerDetails: null,
    },
    analogDetails: {
      highValue: null,
      lowValue: null,
      sourceMin: null,
      sourceMax: null,
    },
    opc: {
      registerDetails: null,
    },
  };
  public baseInstrument: any;
  public editingIndex: any;
  public showProtocolForm: any = false;
  public baseProtocol: any;

  ngOnInit(): void {
    this.baseInstrument = JSON.parse(JSON.stringify(this.instrumentObj));
    this.baseProtocol = JSON.parse(JSON.stringify(this.protocolObj));
  }

  nextStep() {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  goTo(step: number) {
    if (step < this.currentStep || this.currentStep === 0) {
      this.currentStep = step;
    } else if (step === this.currentStep) this.currentStep = 0;
  }

  saveInstrument() {
    if (this.showForm) {
      if (!this.instrumentObj.sourceName) {
        alert('Source Name is required');
        return;
      }
    } else if (this.showProtocolForm) {
      if (!this.protocolObj.protocolName) {
        alert('Protocol Name is required');
        return;
      }
    }
    if (this.editingIndex !== undefined) {
      this.assets[this.editingIndex] = this.showForm && !this.showProtocolForm ? { ...this.instrumentObj } : { ...this.protocolObj };
      this.editingIndex = undefined;
    } else {
      this.assets.push(this.showForm && !this.showProtocolForm ? { ...this.instrumentObj } : { ...this.protocolObj });
    }
    this.instrumentObj = this.baseInstrument;
    this.protocolObj = this.baseProtocol;
    this.showForm = false;
    this.showProtocolForm = false;
    this.currentStep = 1;
    this.editingIndex = undefined;
    console.log('Saved Instrument:', this.assets);
  }

  getIndicatorColor(instrument: any): string {
    if (instrument.sourceName) {
      return 'var(--primary-color);';
    } else if (instrument.protocolName) {
      return 'blue';
    }
    return 'gray';
  }

  getIndicatorTooltip(instrument: any): string {
    if (instrument.sourceName) {
      return 'Source';
    } else if (instrument.protocolName) {
      return 'Protocol';
    }
    return 'Unknown';
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  toggleProtocolForm() {
    this.showProtocolForm = !this.showProtocolForm;
  }

  addInstrument() {
    if (this.eachInstrument?.name?.trim()) {
      this.eachInstrument = {};
      this.showForm = false;
    }
  }

  checkConnectivity(name: string) {
    alert(`Checking connectivity for ${name}`);
  }

  editInstrument(eachObj: any, index: number) {
    if(eachObj?.sourceName) {
      this.instrumentObj = { ...eachObj };
      this.showForm = true;
    }
    else if (eachObj?.protocolName) {
      this.protocolObj = { ...eachObj };
      this.showProtocolForm = true;
    }
    this.currentStep = 1;
    this.editingIndex = index;
    this.instrumentObj = { ...this.assets[index] };
  }

  deleteInstrument(name: string) {
    this.assets = this.assets.filter((inst: any) => inst.sourceName !== name);
  }
}
