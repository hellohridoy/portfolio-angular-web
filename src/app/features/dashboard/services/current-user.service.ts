import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError, filter, take } from 'rxjs/operators';
import { CurrentUser, CurrentUserProfile } from '../model/current-user.model';
import { ApiService } from '../../../core/services/api.service';
import { AllUrls } from '../../../api/all_urls';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {
  private currentUserSubject = new BehaviorSubject<CurrentUser | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private isLoading = false;
  private hasLoaded = false;

  constructor(private apiService: ApiService) {}

  loadCurrentUser(pin?: string, email?: string): Observable<CurrentUser> {
    // If already loaded, return the cached data
    if (this.hasLoaded && this.currentUserSubject.value) {
      return this.currentUser$.pipe(
        filter(user => user !== null),
        take(1)
      );
    }

    // If already loading, return the current observable
    if (this.isLoading) {
      return this.currentUser$.pipe(
        filter(user => user !== null),
        take(1)
      );
    }

    this.isLoading = true;

    // Prepare query parameters
    let params = new HttpParams();

    if (pin) {
      params = params.set('pin', pin);
    } else if (email) {
      params = params.set('email', email);
    } else {
      console.warn('⚠️ No pin or email provided. Backend will reject the request.');
      this.isLoading = false;
      return throwError(() => new Error('Provide either pin or email'));
    }

    return this.apiService.get<CurrentUser>(AllUrls.getEmployeeOrganogramUrl(), { params }).pipe(
      tap(user => {
        this.currentUserSubject.next(user);
        this.isLoading = false;
        this.hasLoaded = true;
        console.log('✅ User data loaded and cached:', user.full_name);
      }),
      catchError(error => {
        this.isLoading = false;
        return throwError(() => error);
      })
    );
  }

  /** 🔹 Get cached logged-in user synchronously */
  getCurrentUser(): CurrentUser | null {
    return this.currentUserSubject.value;
  }


  hasReportees(): boolean {
    const user = this.currentUserSubject.value;
    console.log("has reportees"+user?.reportees.length);
    return !!(user?.reportees?.length && user.reportees.length > 0);

  }

  getReporteesCount(): number {
    return this.currentUserSubject.value?.reportees?.length || 0;
  }

  getTotalReporteesCount(): number {
    const user = this.currentUserSubject.value;
    return user?.reportees ? this.countAllReportees(user.reportees) : 0;
  }

  private countAllReportees(reportees: any[]): number {
    let count = reportees.length;
    reportees.forEach(r => {
      if (r.reportees?.length) count += this.countAllReportees(r.reportees);
    });
    return count;
  }

  getPin(): string | null {
    return this.currentUserSubject.value?.pin || null;
  }

  getEmail(): string | null {
    return this.currentUserSubject.value?.email || null;
  }

  getReportees(): any[] {
    return this.currentUserSubject.value?.reportees || [];
  }

  // Method to get the complete user hierarchy for team view
  getUserHierarchyForTeamView(): CurrentUser | null {
    return this.currentUserSubject.value;
  }

  clearCurrentUser(): void {
    this.currentUserSubject.next(null);
    this.hasLoaded = false;
  }

  /** 🔹 Fetch a viewed (non-cached) user — for profile/overview pages */
  fetchIndividualUserByMail(userId?: string, email?: string): Observable<CurrentUser> {
    const params = new HttpParams({ fromObject: { user_id: userId || '', email: email || '' } });
    return this.apiService.get<CurrentUser>(AllUrls.getEmployeeOrganogramUrl(), { params });
  }
}
