import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PageHeaderConfig } from '../models/title-with-button-config.model';

@Injectable({ providedIn: 'root' })
export class TitleWithButtonService {
  private configSubject = new BehaviorSubject<PageHeaderConfig>({actions: []});
  config$ = this.configSubject.asObservable();

  setConfig(config: PageHeaderConfig) {
    this.configSubject.next(config);
  }

}
