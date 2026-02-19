// work-log-update.service.ts
import { Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WorkLogUpdateService {
  private workLogAddedSource = new Subject<any>();
  private workLogUpdatedSource = new Subject<any>();
  private workLogDeletedSource = new Subject<any>();

  // Signals for real-time state
  private readonly workLogChanges = signal<number>(0);
  readonly workLogChangeCount = this.workLogChanges.asReadonly();

  workLogAdded$ = this.workLogAddedSource.asObservable();
  workLogUpdated$ = this.workLogUpdatedSource.asObservable();
  workLogDeleted$ = this.workLogDeletedSource.asObservable();

  notifyWorkLogAdded(workLog: any) {
    console.log('🟣 WorkLogUpdateService: Broadcasting work log added', workLog);
    this.workLogAddedSource.next(workLog);
    this.workLogChanges.update(count => count + 1);
  }

  notifyWorkLogUpdated(workLog: any) {
    console.log('🟣 WorkLogUpdateService: Broadcasting work log updated', workLog);
    this.workLogUpdatedSource.next(workLog);
    this.workLogChanges.update(count => count + 1);
  }

  notifyWorkLogDeleted(workLogId: number) {
    console.log('🟣 WorkLogUpdateService: Broadcasting work log deleted', workLogId);
    this.workLogDeletedSource.next(workLogId);
    this.workLogChanges.update(count => count + 1);
  }

  // Reset change counter if needed
  resetChangeCounter(): void {
    this.workLogChanges.set(0);
  }
}
