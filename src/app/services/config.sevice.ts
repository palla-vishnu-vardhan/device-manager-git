// config.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private http = inject(HttpClient);
  public breadcrumdSubscriber: any = new Subject<any>();
  getMenus(): Observable<any[]> {
    return this.http.get<any[]>('./assets/jsons/menus.json'); // NOTE: no leading slash
  }
}
