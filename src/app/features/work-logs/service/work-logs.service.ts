// work-logs.service.ts
import { Injectable, signal, inject, computed } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { WorkLogApiResponse, WorkLogApiItem, WorkLogItem } from '../model/work-logs.model';
import { AllUrls } from '../../../api/all_urls';
import { ApiService } from '../../../core/services/api.service';

@Injectable({
  providedIn: 'root'
})
export class WorkLogService {
  private apiService = inject(ApiService);

  // Signals for state management
  private workLogsData = signal<WorkLogItem[]>([]);
  private workLogsMeta = signal<any>(null);
  private loadingState = signal<boolean>(false);
  private errorState = signal<string | null>(null);

  // Public computed signals for components to use
  workLogs = this.workLogsData.asReadonly();
  meta = this.workLogsMeta.asReadonly();
  isLoading = this.loadingState.asReadonly();
  error = this.errorState.asReadonly();

  getWorkLogsForUser(
    authorEmail: string,
    page: number = 1,
    perPage: number = 10,
    fromDate?: string,
    toDate?: string
  ): Observable<{ data: WorkLogItem[]; meta: any }> {
    this.setLoadingState(true);

    let params = new HttpParams()
      .set('email', authorEmail)
      .set('page', page.toString())
      .set('per_page', perPage.toString());

    if (fromDate) {
      params = params.set('from_date', fromDate);
    }
    if (toDate) {
      params = params.set('to_date', toDate);
    }

    return this.apiService.get<WorkLogApiResponse>(AllUrls.getCombinedWorkLogsUrl(), { params }).pipe(
      map(response => {
        console.log('API Response for user:', response);
        const result = {
          data: this.mapApiDataToTableData(response.data || []),
          meta: response.meta
        };
        return result;
      }),
      tap(result => {
        // Update signals with new data
        this.workLogsData.set(result.data);
        this.workLogsMeta.set(result.meta);
        this.loadingState.set(false);
        this.errorState.set(null);
      }),
      catchError(error => {
        console.error('Error fetching work logs:', error);
        this.setErrorState('Failed to fetch work logs');
        const errorResult = { data: [], meta: null };
        return of(errorResult);
      })
    );
  }

  getWorkLogsForTeam(
    authorEmail: string,
    pin: string,
    page: number = 1,
    perPage: number = 100,
    fromDate?: string,
    toDate?: string
  ): Observable<{ data: WorkLogItem[]; meta: any }> {
    this.setLoadingState(true);

    let params = new HttpParams()
      .set('email', authorEmail)
      .set('page', page.toString())
      .set('per_page', perPage.toString());

    if (fromDate) params = params.set('from_date', fromDate);
    if (toDate) params = params.set('to_date', toDate);

    return this.apiService.get<WorkLogApiResponse>(AllUrls.getCombinedWorkLogsUrl(), { params }).pipe(
      map((response: WorkLogApiResponse) => {
        const result = {
          data: this.mapApiDataToTableData(response.data || []),
          meta: response.meta
        };
        return result;
      }),
      tap(result => {
        // Update signals with new data
        this.workLogsData.set(result.data);
        this.workLogsMeta.set(result.meta);
        this.loadingState.set(false);
        this.errorState.set(null);
      }),
      catchError(error => {
        console.error('Error fetching team work logs:', error);
        this.setErrorState('Failed to fetch team work logs');
        const errorResult = { data: [], meta: null };
        return of(errorResult);
      })
    );
  }

  // Helper methods for state management
  private setLoadingState(loading: boolean): void {
    this.loadingState.set(loading);
    if (loading) {
      this.errorState.set(null);
    }
  }

  private setErrorState(error: string): void {
    this.errorState.set(error);
    this.loadingState.set(false);
    this.workLogsData.set([]);
    this.workLogsMeta.set(null);
  }

  // Method to manually update work logs (if needed)
  setWorkLogs(data: WorkLogItem[]): void {
    this.workLogsData.set(data);
  }

  // Method to manually update meta (if needed)
  setMeta(meta: any): void {
    this.workLogsMeta.set(meta);
  }

  // Method to clear all data
  clearWorkLogs(): void {
    this.workLogsData.set([]);
    this.workLogsMeta.set(null);
    this.errorState.set(null);
    this.loadingState.set(false);
  }

  private mapApiDataToTableData(apiData: WorkLogApiItem[]): WorkLogItem[] {
    if (!apiData || apiData.length === 0) {
      return [];
    }

    return apiData.map(item => ({
      projectName: item.project_name || 'Unassigned Project',
      workCategory: item.work_category_name || 'General Task',
      projectCategory: item.project_category_name || '-',
      description: item.description || 'No description provided',
      hours: this.convertMinutesToHours(item.time_spent_minutes),
      date: new Date(item.started),
      issueId: item.issue_id ? item.issue_id.toString() : undefined,
      authorEmail: item.author_email,
      authorDisplay: item.author_display
    }));
  }

  private determineProjectCategory(item: WorkLogApiItem): string {
    const categoryMap: { [key: number]: string } = {
      1: 'development',
      2: 'amc',
      3: 'rnd',
      4: 'support',
      5: 'amc_support'
    };

    if (item.work_category_id && categoryMap[item.work_category_id]) {
      return categoryMap[item.work_category_id];
    }

    return 'development';
  }

  private convertSecondsToHours(seconds: number): number {
    if (!seconds || seconds === 0) return 0;
    return Math.round((seconds / 3600) * 10) / 10;
  }

  private convertMinutesToHours(minutes: number): number {
    if (!minutes || minutes === 0) return 0;
    return Math.round((minutes / 60) * 10) / 10;   // 1 decimal place
  }

}
