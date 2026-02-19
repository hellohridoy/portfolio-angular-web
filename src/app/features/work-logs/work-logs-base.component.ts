// work-logs-base.component.ts
import { Directive, OnInit, OnDestroy, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Subscription } from 'rxjs';
import { WorkLogService } from './service/work-logs.service';
import { TitleWithButtonService } from '../../shared/services/title-with-button.service';
import { CurrentUserService } from '../dashboard/services/current-user.service';

@Directive()
export abstract class WorkLogsBaseComponent implements OnInit, OnDestroy, OnChanges {
  // Added for real-time updates
  @Input() workLogAddedTrigger: number = 0;

  protected authorEmail: string = '';
  protected pin: string = '';
  protected subscription?: Subscription;

  // Date range
  currentStartDate: string = '';
  currentEndDate: string = '';
  dateRangeLabel: string = '';

  // State
  isLoading = false;
  currentPage = 1;
  canAccessTeamView = false;

  // Month names
  protected readonly monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  protected constructor(
    protected workLogService: WorkLogService,
    protected titleWithButtonService: TitleWithButtonService,
    protected currentUserService: CurrentUserService
  ) {}

  ngOnInit() {
    this.initializeUser();
  }

  // Added for real-time updates with debug logs
  ngOnChanges(changes: SimpleChanges) {
    console.log('🟡 ngOnChanges called with changes:', changes);

    if (changes['workLogAddedTrigger']) {
      console.log('🟡 workLogAddedTrigger changed from',
        changes['workLogAddedTrigger'].previousValue,
        'to',
        changes['workLogAddedTrigger'].currentValue);

      if (!changes['workLogAddedTrigger'].firstChange) {
        console.log('🟡 Not first change, calling loadData()');
        this.loadData();
      } else {
        console.log('🟡 First change, skipping loadData()');
      }
    }
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  protected initializeUser(): void {
    this.currentUserService.loadCurrentUser().subscribe({
      next: (user) => {
        this.authorEmail = user.email;
        this.pin = user.pin;
        this.canAccessTeamView = this.currentUserService.hasReportees();

        this.onUserLoaded();
      },
      error: (error) => {
        console.error('Error loading user profile:', error);
        this.handleUserLoadError(error);
      }
    });
  }

  protected abstract onUserLoaded(): void;
  protected abstract handleUserLoadError(error: any): void;
  protected abstract loadData(): void;

  protected getCurrentMonthRange(): { startDate: string; endDate: string } {
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    return {
      startDate: this.formatDate(start),
      endDate: this.formatDate(end)
    };
  }

  protected formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  protected updateDateRangeLabel(date: Date): void {
    this.dateRangeLabel = this.formatMonthYear(date);
  }

  protected formatMonthYear(date: Date): string {
    return `${this.monthNames[date.getMonth()]}, ${date.getFullYear()}`;
  }

  protected isCurrentMonth(month: number, year: number): boolean {
    const today = new Date();
    return month === today.getMonth() && year === today.getFullYear();
  }

  protected navigateToPreviousMonth(currentMonth: number, currentYear: number): { month: number; year: number } {
    if (currentMonth === 0) {
      return { month: 11, year: currentYear - 1 };
    } else {
      return { month: currentMonth - 1, year: currentYear };
    }
  }

  protected navigateToNextMonth(currentMonth: number, currentYear: number): { month: number; year: number } {
    if (currentMonth === 11) {
      return { month: 0, year: currentYear + 1 };
    } else {
      return { month: currentMonth + 1, year: currentYear };
    }
  }

  protected getStartOfMonth(year: number, month: number): string {
    const startDate = new Date(year, month, 1);
    return startDate.toISOString().split('T')[0];
  }

  protected getEndOfMonth(year: number, month: number): string {
    const endDate = new Date(year, month + 1, 0);
    return endDate.toISOString().split('T')[0];
  }

  protected isWeekend(date: Date): boolean {
    const day = date.getDay();
    return day === 0 || day === 6;
  }

  protected isSameDay(date1: Date, date2: Date | string): boolean {
    const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
    return date1.getDate() === d2.getDate() &&
      date1.getMonth() === d2.getMonth() &&
      date1.getFullYear() === d2.getFullYear();
  }

  protected abstract updateTitleConfig(): void;
}
