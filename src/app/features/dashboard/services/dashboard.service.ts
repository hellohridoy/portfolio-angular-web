import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable, of } from "rxjs";
import { map, catchError } from 'rxjs/operators';
import {
  CapacityDistributionListItem,
  ProjectInvolvetnentListItem,
  TeamReportResponse,
  TeamReportSummary,
  CapacityDistributionResponse,
  CapacityDistributionMember,
  DashboardSummaryStats
} from "../model/dashboard.model";
import { ApiService } from "../../../core/services/api.service";
import { AllUrls } from "../../../api/all_urls";
import { projectSummaryMapper } from "../mappers/project-summary.mapper";
import { projectInvolvementMapper } from "../mappers/project-involvement.mapper";
import {DateRange} from "../../../shared/models/date-range.model";

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private apiService: ApiService) {}

  /**
   * Get last 30 days date range
   */
  getLast30DaysRange(): { startDate: string, endDate: string } {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0]
    };
  }

  /**
   * Get project-wise summary for individual user
   */
  getProjectWiseSummary(authorEmail: string, fromDate: string, toDate: string) {
    const params = new HttpParams()
      .set('email', authorEmail)
      .set('from_date', fromDate)
      .set('to_date', toDate);

    return this.apiService.get<any>(AllUrls.getProjectWiseSummaryUrl(), { params }).pipe(
      map(response => ({
        data: projectSummaryMapper.fromApi(response),
        summary: response.summary
      }))
    );
  }

  calculateSummaryStats(summary: any): DashboardSummaryStats {
    return {
      allocationPercentage: Number(summary.allocation_percentage) || 0,
      averageHoursPerProject: Number(summary.average_hours_per_project) || 0,
      plannedHours: Number(summary.planned_hours) || 0,
      totalHours: Number(summary.total_hours) || 0,
      totalProjects: Number(summary.total_projects) || 0,
      totalWorklogs: Number(summary.total_worklogs) || 0,
      utilizationRate: Number(summary.utilization_rate) || 0
    };
  }

  getTeamReportProjects(
    pin: string,
    startDate: string,
    endDate: string
  ): Observable<TeamReportResponse> {
    let params = new HttpParams()
      .set('pin', pin)
      .set('from_date', startDate)
      .set('to_date', endDate);

    return this.apiService.get<TeamReportResponse>(AllUrls.getTeamReportProjectUrl(), { params });
  }

  /**
   * Get capacity distribution
   */
  getCapacityDistributionFromAPI(
    pin: string,
    startDate: string,
    endDate: string
  ): Observable<CapacityDistributionResponse> {
    let params = new HttpParams()
      .set('pin', pin)
      .set('from_date', startDate)
      .set('to_date', endDate);

    return this.apiService.get<CapacityDistributionResponse>(
      AllUrls.getTeamReportCapacityDistributionUrl(),
      { params }
    );
  }

  getCapacityDistributionForTable(
    pin: string,
    startDate: string,
    endDate: string
  ): Observable<CapacityDistributionListItem[]> {
    return this.getCapacityDistributionFromAPI(pin, startDate, endDate).pipe(
      map(response => response.data.map(member =>
        this.mapCapacityDistributionToTable(member)
      )),
      catchError(error => {
        console.error('Error fetching capacity distribution:', error);
        return of([]);
      })
    );
  }

  private mapCapacityDistributionToTable(member: CapacityDistributionMember): CapacityDistributionListItem {
    const plannedHours = 160;
    const loggedHours = member.logged_hours !== null ? Math.round(member.logged_hours) : null;

    return {
      name: member.name,
      email: member.email,
      pin: member.pin,
      assignedProject: member.assigned_projects_count,
      allocation: `${member.allocation_percentage}%`,
      logged: loggedHours,
      planned: plannedHours,
      loggedPlanned: `${loggedHours !== null ? loggedHours : '-'}/${plannedHours}`,
      utilization: `${member.utilization_percentage}%`,
      lastLogged: member.last_logged ? new Date(member.last_logged) : null,
      action: member.action
    };
  }

  /**
   * Get project involvement
   */
  getProjectInvolvementFromAPI(
    pin: string,
    startDate: string,
    endDate: string
  ): Observable<ProjectInvolvetnentListItem[]> {
    return this.getTeamReportProjects(pin, startDate, endDate).pipe(
      map(response => projectInvolvementMapper.fromApi(response.data)),
      catchError(error => {
        console.error('Error fetching project involvement:', error);
        return of([]);
      })
    );
  }

  /**
   * Get team summary
   */
  getTeamSummary(
    pin: string,
    startDate: string,
    endDate: string
  ): Observable<TeamReportSummary> {
    return this.getTeamReportProjects(pin, startDate, endDate).pipe(
      map(response => response.summary),
      catchError(error => {
        console.error('Error fetching team summary:', error);
        throw error;
      })
    );
  }

  /**
   * Calculate date range for navigation
   */
  calculateDateRange(
    period: 'previous' | 'next' | 'current',
    currentStartDate: string,
    currentEndDate: string
  ): DateRange {
    const start = new Date(currentStartDate);
    const end = new Date(currentEndDate);

    // Calculate the number of days in the current range
    const daysDiff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    let newStart: Date;
    let newEnd: Date;

    if (period === 'previous') {
      newEnd = new Date(start);
      newEnd.setDate(newEnd.getDate() - 1);
      newStart = new Date(newEnd);
      newStart.setDate(newStart.getDate() - daysDiff);
    } else if (period === 'next') {
      newStart = new Date(end);
      newStart.setDate(newStart.getDate() + 1);
      newEnd = new Date(newStart);
      newEnd.setDate(newEnd.getDate() + daysDiff);

      // Don't go beyond today
      const today = new Date();
      if (newEnd > today) {
        newEnd = today;
      }
    } else {
      return {
        startDate: currentStartDate,
        endDate: currentEndDate
      };
    }

    return {
      startDate: newStart.toISOString().split('T')[0],
      endDate: newEnd.toISOString().split('T')[0]
    };
  }
}
