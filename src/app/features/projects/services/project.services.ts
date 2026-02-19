import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import {
  ProjectApiResponse,
  Project,
  ActiveProjectListItem,
  ArchiveProjectListItem,
  CrmProjectListItem,
  ProjectCategory,
} from '../model/project.model';
import { ApiService } from '../../../core/services/api.service';
import { AllUrls } from '../../../api/all_urls';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(private apiService: ApiService) {}

  /**
   * Get all projects from API
   */
  getAllProjects(page: number = 1, perPage: number = 100): Observable<ProjectApiResponse> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('per_page', perPage.toString());

    return this.apiService.get<ProjectApiResponse>(AllUrls.getProjectsUrl(), { params }).pipe(
      catchError(error => {
        console.error('Error fetching projects:', error);
        return of({
          data: [],
          links: { first: '', last: '', prev: null, next: null },
          meta: {
            current_page: 1,
            from: 0,
            last_page: 1,
            links: [],
            path: '',
            per_page: perPage,
            to: 0,
            total: 0
          }
        });
      })
    );
  }

  /**
   * Get active projects
   */
  getActiveProjects(): Observable<ActiveProjectListItem[]> {
    return this.getAllProjects(1, 100).pipe(
      map(response => {
        const activeProjects = response.data.filter(project =>
          !this.isArchivedProject(project) &&
          project.lead_active_status === true
        );
        return activeProjects.map(project => this.mapToActiveProject(project));
      })
    );
  }

  /**
   * Get archived projects
   */
  getArchivedProjects(): Observable<ArchiveProjectListItem[]> {
    return this.getAllProjects(1, 100).pipe(
      map(response => {
        const archivedProjects = response.data.filter(project =>
          this.isArchivedProject(project)
        );
        return archivedProjects.map(project => this.mapToArchivedProject(project));
      })
    );
  }

  /**
   * Get CRM lead projects (placeholder - replace with actual CRM API when available)
   */
  getCrmProjects(): Observable<CrmProjectListItem[]> {
    // This should be replaced with actual CRM API call
    return of([]);
  }

  /**
   * Check if project is archived
   */
  private isArchivedProject(project: Project): boolean {
    return project.name.toLowerCase().includes('[archived]') ||
      project.name.toLowerCase().includes('archived');
  }

  /**
   * Determine project category based on project name and type
   */
  private determineCategory(project: Project): string {
    const name = project.name.toLowerCase();

    if (name.includes('devops') || name.includes('infrastructure')) {
      return ProjectCategory.INFRASTRUCTURE;
    }
    if (name.includes('recruitment')) {
      return ProjectCategory.RECRUITMENT;
    }
    if (name.includes('admin') || name.includes('procurement')) {
      return ProjectCategory.ADMIN;
    }
    if (name.includes('support') || name.includes('service')) {
      return ProjectCategory.SUPPORT;
    }
    if (name.includes('amc') || name.includes('maintenance')) {
      return ProjectCategory.AMC;
    }

    return ProjectCategory.DEVELOPMENT;
  }

  /**
   * Map API item to Active Project display model
   */
  private mapToActiveProject(project: Project): ActiveProjectListItem {
    return {
      id: project.id,
      projectName: project.name,
      client: project.client || 'N/A',
      category: this.determineCategory(project),
      manager: project.lead_displayname,
      timeline: this.formatTimeline(project),
      budget: 'N/A', // Add when budget data is available
      contracts: '0/0' // Add when contract data is available
    };
  }

  /**
   * Map API item to Archived Project display model
   */
  private mapToArchivedProject(project: Project): ArchiveProjectListItem {
    return {
      id: project.id,
      projectName: project.name.replace('[Archived]', '').trim(),
      client: project.client || 'N/A',
      category: this.determineCategory(project),
      manager: project.lead_displayname,
      timeline: this.formatTimeline(project),
      budget: 'N/A',
      progress: '100%'
    };
  }

  /**
   * Format timeline from dates
   */
  private formatTimeline(project: Project): string {
    const createdDate = new Date(project.created_at);
    const currentDate = new Date();

    const monthsDiff = Math.floor(
      (currentDate.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24 * 30)
    );

    if (monthsDiff < 1) {
      return 'Less than a month';
    } else if (monthsDiff < 12) {
      return `${monthsDiff} month${monthsDiff > 1 ? 's' : ''}`;
    } else {
      const years = Math.floor(monthsDiff / 12);
      const remainingMonths = monthsDiff % 12;
      return `${years} year${years > 1 ? 's' : ''}${remainingMonths > 0 ? ` ${remainingMonths} month${remainingMonths > 1 ? 's' : ''}` : ''}`;
    }
  }

  /**
   * Search projects by term
   */
  searchProjects(projects: any[], searchTerm: string): any[] {
    if (!searchTerm || searchTerm.trim() === '') {
      return projects;
    }

    const term = searchTerm.toLowerCase().trim();

    return projects.filter(project => {
      return (
        project.projectName?.toLowerCase().includes(term) ||
        project.client?.toLowerCase().includes(term) ||
        project.manager?.toLowerCase().includes(term) ||
        project.category?.toLowerCase().includes(term) ||
        project.opportunity?.toLowerCase().includes(term)
      );
    });
  }

  /**
   * Filter projects by category
   */
  filterByCategory(projects: any[], category: string): any[] {
    if (!category || category === 'all') {
      return projects;
    }

    return projects.filter(project =>
      project.category?.toLowerCase() === category.toLowerCase()
    );
  }

  // Legacy methods for backward compatibility
  getActiveProjectItem(): Observable<ActiveProjectListItem[]> {
    return this.getActiveProjects();
  }

  getArchiveProjectItem(): Observable<ArchiveProjectListItem[]> {
    return this.getArchivedProjects();
  }

  getCrmProjectItem(): Observable<CrmProjectListItem[]> {
    return this.getCrmProjects();
  }
}
