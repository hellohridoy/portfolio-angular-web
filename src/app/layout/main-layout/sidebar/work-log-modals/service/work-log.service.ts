import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiService } from "../../../../../core/services/api.service";
import { AllUrls } from "../../../../../api/all_urls";
import { WorkLogPayload } from "../models/work-log.models";

@Injectable({
  providedIn: 'root'
})
export class WorkLogService {
  // Signal to track loading state
  private readonly _isCreating = signal<boolean>(false);
  readonly isCreating = this._isCreating.asReadonly();

  // Signal to track the last created work log
  private readonly _lastCreatedWorkLog = signal<any>(null);
  readonly lastCreatedWorkLog = this._lastCreatedWorkLog.asReadonly();

  // Signal to track errors
  private readonly _error = signal<string | null>(null);
  readonly error = this._error.asReadonly();

  constructor(private apiService: ApiService) {}

  getWorkLogs(): Observable<any> {
    return this.apiService.get(AllUrls.addWorkLogsUrl());
  }

  createWorkLog(payload: WorkLogPayload): Observable<any> {
    this._isCreating.set(true);
    this._error.set(null);

    return this.apiService.post(AllUrls.addWorkLogsUrl(), payload).pipe(
      tap({
        next: (response) => {
          this._isCreating.set(false);
          this._lastCreatedWorkLog.set(response);
        },
        error: (error) => {
          this._isCreating.set(false);
          this._error.set(error.message || 'Failed to create work log');
        }
      })
    );
  }

  clearError(): void {
    this._error.set(null);
  }

  clearLastCreatedWorkLog(): void {
    this._lastCreatedWorkLog.set(null);
  }

  // Add these methods if they don't exist in your service
}
