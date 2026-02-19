// monthly-timesheet.service.ts
import { Injectable, signal, inject } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { ApiService } from "../../../core/services/api.service";
import { AllUrls } from "../../../api/all_urls";
import { TimesheetResponse, TransformedTimesheetData } from "../model/dashboard.model";
import { timesheetMapper } from "../mappers/timesheet.mapper";

@Injectable({ providedIn: 'root' })
export class TimesheetService {
  private apiService = inject(ApiService);

  // Signals for real-time state management
  private timesheetData = signal<TransformedTimesheetData | null>(null);
  private loadingState = signal<boolean>(false);
  private errorState = signal<string | null>(null);

  // Public computed signals for components
  readonly data = this.timesheetData.asReadonly();
  readonly isLoading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();

  getTimesheetData(
    userEmail: string,
    fromDate: string,
    toDate: string
  ): Observable<TransformedTimesheetData> {
    this.loadingState.set(true);
    this.errorState.set(null);

    const params = new HttpParams()
      .set('email', userEmail)
      .set('from_date', fromDate)
      .set('to_date', toDate);

    return this.apiService
      .get<TimesheetResponse>(AllUrls.getMonthlyTimeSheetListUrl(), { params })
      .pipe(
        map(response => timesheetMapper.fromApi(response)),
        tap(data => {
          this.timesheetData.set(data);
          this.loadingState.set(false);
          this.errorState.set(null);
        }),
        catchError(error => {
          this.loadingState.set(false);
          this.errorState.set(error.message || 'Failed to load timesheet data');
          return throwError(() => error);
        })
      );
  }

  // Method to manually update data (for real-time updates)
  updateTimesheetData(newData: TransformedTimesheetData): void {
    this.timesheetData.set(newData);
  }

  // Method to clear data
  clearTimesheetData(): void {
    this.timesheetData.set(null);
    this.errorState.set(null);
  }

  // Method to refresh data
  refreshTimesheetData(userEmail: string, fromDate: string, toDate: string): void {
    this.getTimesheetData(userEmail, fromDate, toDate).subscribe();
  }
}
