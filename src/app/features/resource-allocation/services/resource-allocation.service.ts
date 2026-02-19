import { Injectable } from '@angular/core';
import { Observable, of, forkJoin, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../../../core/services/api.service';
import { AllUrls } from '../../../api/all_urls';
import { Project } from '../model/project.model';
import { Member } from '../model/member.model';
import {
  ResourceAllocationApiData,
  ApiResponse,
  YearlyAllocationPayload,
  MonthlyAllocation, AllocationChange
} from '../model/resource-allocation-api.model';
import {resourceAllocationMapper} from "../mappers/resource-allocation.mapper";
import {HttpParams} from "@angular/common/http";



@Injectable({
  providedIn: 'root'
})
export class ResourceAllocationService {
  private pendingChanges: Map<string, AllocationChange> = new Map();

  constructor(
    private apiService: ApiService,
  ) {
  }

  getResourceAllocations(email: string): Observable<{ projects: Project[]; members: Member[] }> {
    return this.getResourceAllocationsList(email).pipe(
      map(apiResponse => resourceAllocationMapper.fromApi(apiResponse)),
      catchError(() => of({ projects: [], members: [] }))
    );
  }
  private getResourceAllocationsList(email: string): Observable<ApiResponse<ResourceAllocationApiData>> {
    let params = new HttpParams().set('email', email);

    return this.apiService.get<ApiResponse<ResourceAllocationApiData>>(
      AllUrls.getResourceAllocationsListUrl(),
      { params }
    );
  }



  trackAllocationChange(
    employeeId: string,
    employeeEmail: string,
    projectId: number,
    month: number,
    year: number,
    allocationPercentage: number,
    role: string
  ): void {
    const key = `${employeeId}-${projectId}-${month}-${year}`;

    this.pendingChanges.set(key, {
      employeeId,
      employeeEmail,
      projectId,
      month,
      year,
      allocationPercentage,
      role
    });

    console.log(`Tracked change: ${key}`, {
      email: employeeEmail,
      project: projectId,
      month: month + 1,
      percentage: allocationPercentage
    });
  }

  hasPendingChanges(): boolean {
    return this.pendingChanges.size > 0;
  }

  getPendingChangesCount(): number {
    return this.pendingChanges.size;
  }

  clearPendingChanges(): void {
    console.log('Clearing pending changes:', this.pendingChanges.size);
    this.pendingChanges.clear();
  }



  isCurrentMonth(month: number, year: number): boolean {
    const now = new Date();
    return month === now.getMonth() && year === now.getFullYear();
  }

  isCurrentOrFutureMonth(month: number, year: number): boolean {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    if (year > currentYear) return true;
    return year === currentYear && month >= currentMonth;

  }

  saveAllocations(members: Member[]): Observable<any> {
    if (this.pendingChanges.size === 0) {
      return of({ success: true, message: 'No changes to save' });
    }

    console.log('Starting save process for', this.pendingChanges.size, 'changes');

    // Validate all changes are for the same year
    const years = new Set<number>();
    this.pendingChanges.forEach(change => years.add(change.year));

    if (years.size > 1) {
      console.error('Multiple years detected in changes:', Array.from(years));
      return throwError(() => ({
        success: false,
        message: 'Cannot save allocations for multiple years at once'
      }));
    }

    const groupedByEmployeeProject = this.groupChangesByEmployeeProject();
    const payloads: YearlyAllocationPayload[] = [];

    groupedByEmployeeProject.forEach((changes, key) => {
      const [employeeEmail, projectId] = key.split('|');
      const member = members.find(m => m.employeeEmail === employeeEmail);

      if (!member) {
        console.warn(`Member not found for email: ${employeeEmail}`);
        return;
      }

      const project = member.projects.find(p => p.id === Number(projectId));
      if (!project) {
        console.warn(`Project ${projectId} not found for member ${employeeEmail}`);
        return;
      }

      const monthlyAllocations: MonthlyAllocation[] = [];
      const firstChange = changes[0];

      // Build all 12 months
      for (let month = 1; month <= 12; month++) {
        const monthIndex = month - 1;
        const change = changes.find(c => c.month === monthIndex);

        if (change) {
          // Use the changed value
          monthlyAllocations.push({
            month: month,
            percentage: change.allocationPercentage,
            is_active: true
          });
        } else {
          // Preserve existing allocation
          const existingAllocation = project.allocations[monthIndex] || 0;
          monthlyAllocations.push({
            month: month,
            percentage: existingAllocation,
            is_active: true
          });
        }
      }

      const payload: YearlyAllocationPayload = {
        year: firstChange.year,
        employee_email: employeeEmail,
        project_id: parseInt(projectId, 10),
        role: firstChange.role,
        notes: `Allocation updated for year ${firstChange.year}`,
        monthly_allocations: monthlyAllocations
      };

      console.log('Created payload for', employeeEmail, projectId, payload);
      payloads.push(payload);
    });

    if (payloads.length === 0) {
      console.warn('No valid payloads created from changes');
      return of({ success: true, message: 'No valid changes to save' });
    }

    console.log('Sending', payloads.length, 'payloads to API');

    const requests = payloads.map(payload =>
      this.apiService.post(AllUrls.saveResourceAllocationsYearlyUrl(), payload).pipe(
        catchError(error => {
          console.error('Failed to save allocation:', payload, error);
          return throwError(() => error);
        })
      )
    );

    return forkJoin(requests).pipe(
      map(responses => {
        console.log('All allocations saved successfully:', responses);
        this.clearPendingChanges();
        return {
          success: true,
          message: `Successfully saved ${payloads.length} allocation(s)`,
          data: responses
        };
      }),
      catchError(error => {
        console.error('Error saving allocations:', error);
        return throwError(() => ({
          success: false,
          message: 'Failed to save allocations. Please try again.',
          error: error
        }));
      })
    );
  }

  private groupChangesByEmployeeProject(): Map<string, AllocationChange[]> {
    const grouped = new Map<string, AllocationChange[]>();

    this.pendingChanges.forEach((change) => {
      const key = `${change.employeeEmail}|${change.projectId}`;

      if (!grouped.has(key)) {
        grouped.set(key, []);
      }

      grouped.get(key)!.push(change);
    });

    console.log('Grouped changes by employee-project:', grouped.size, 'groups');
    return grouped;
  }


}
