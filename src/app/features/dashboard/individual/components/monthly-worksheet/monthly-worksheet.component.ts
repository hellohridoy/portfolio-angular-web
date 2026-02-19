import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  Input,
  OnChanges,
  OnInit,
  ViewChild,
  computed,
  effect,
  inject
} from '@angular/core';
import { NgClass, NgOptimizedImage, SlicePipe } from "@angular/common";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProjectCategoryComponentComponent } from "../../../components/project-category/project-category-component.component";
import { getCategoryColor } from "../../../../../shared/constants/category.constants";
import { HoursData, Project } from "../../../model/dashboard.model";
import { TimesheetService } from "../../../services/monthly-timesheet.service";
import { AuthTokenService } from "../../../../../core/services/auth-token.service";
import { DateRange } from "../../../../../shared/models/date-range.model";
import {
  WorkLogUpdateService
} from "../../../../../layout/main-layout/sidebar/work-log-modals/service/work-log-update.service";
import {
  WorkLogsModalComponent
} from "../../../../../layout/main-layout/sidebar/work-log-modals/work-log-modals.component";
import { ModalConfig } from "../../../../../shared/components/modal/models/reusable-modal.model";
import { WorkLogService } from "../../../../work-logs/service/work-logs.service";
import { Subscription } from "rxjs";
import { CurrentUserService } from "../../../services/current-user.service";
import {
  WorkLogEntry,
  WorkLogSection
} from "../../../../../layout/main-layout/sidebar/work-log-modals/models/work-log.models";
import { TableConfiguration } from "../../../../../shared/models/table-config.model";

export interface DayData {
  date: number;
  fullDate: Date;
  dateStr: string;
  dayName: string;
  isWeekend: boolean;
  isHoliday: boolean;
  isOnLeave: boolean;
}

@Component({
  selector: 'app-timesheet',
  templateUrl: './monthly-worksheet.component.html',
  standalone: true,
  imports: [
    NgClass,
    ProjectCategoryComponentComponent,
    NgOptimizedImage,
    WorkLogsModalComponent,
    SlicePipe
  ],
  styleUrls: ['./monthly-worksheet.component.scss']
})
export class MonthlyTimesheetComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() email: string = '';
  @Input() dateRange!: DateRange;
  workLogModalConfig: ModalConfig = {
    show: false,
    title: 'Work Logs',
    showActionButton: false,
    actionLabel: 'Add Work Log'
  };


  workLogData: any = {
    date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    logsRecorded: '0 logs recorded',
    totalLogged: '0h 0m',
    sections: []
  };

  // Keep the same property names for template compatibility
  projects: Project[] = [];
  hoursData: HoursData = {};

  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();
  currentDayStart = 1;
  readonly daysPerPage = 15;
  protected subscription?: Subscription;
  protected authorEmail: string = '';
  currentPage = 1;
  currentStartDate: string = '';
  currentEndDate: string = '';
  @ViewChild('horizontalScroll') horizontalScroll?: ElementRef<HTMLElement>;
  @ViewChild('scrollbarTrack') scrollbarTrack?: ElementRef<HTMLElement>;

  // Template-compatible properties (not signals)
  isLoading = false;
  hasError = false;
  hasNoData = false;
  showWorkLogModal = false;


  holidays: string[] = [];
  leaveDays: string[] = [];

  currentMonthName = '';
  currentDayRange = '';
  visibleDays: DayData[] = [];
  isPrevDaysDisabled = false;
  isNextDaysDisabled = false;

  private readonly monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Inject services
  private timesheetService = inject(TimesheetService);
  private workLogUpdateService = inject(WorkLogUpdateService);
  private workLogService = inject(WorkLogService);
  private authTokenService = inject(AuthTokenService);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);
  private currentUserService = inject(CurrentUserService);
  private isScrollbarDragging = false;
  private dragStartX = 0;
  private dragStartScrollLeft = 0;
  private maxScrollLeft = 0;
  scrollThumbWidthPercent = 100;
  scrollThumbLeftPercent = 0;


  workLogTableConfig: TableConfiguration = {
    columns: [],
    data: [],
    actionsAlign: 'center',
    rowClickable: false,
    actions: [],
    loading: true,
    emptyMessage: 'Loading...',
    actionHeaderClass: 'mr-5',
    isPagination: true,
  };
  constructor() {

    this.currentUserService.loadCurrentUser().subscribe({
      next: (user) => {
        this.authorEmail = user.email;
      },
      error: (error) => {
        console.error('Error loading user profile:', error);
      }
    });
    // Effect to sync service signals with component properties
    effect(() => {
      const data = this.timesheetService.data();
      const loading = this.timesheetService.isLoading();
      const error = this.timesheetService.error();

      // Update component properties for template compatibility
      this.isLoading = loading;
      this.hasError = !!error;

      if (data) {
        this.projects = data.projects || [];
        this.hoursData = data.hoursData || {};
        this.hasNoData = this.projects.length === 0;
        this.updateCurrentView();
      }

      this.cdr.detectChanges();
    });

    // Listen for work log updates to refresh data
    this.setupWorkLogUpdates();
  }

  ngOnInit(): void {
    if (!this.email) {
      this.loadUserData();
    }
    this.loadTimesheetData();
  }

  ngAfterViewInit(): void {
    this.scheduleScrollbarSync();
  }


  addWorkLog(data: any): void {
    this.isLoading = true;
    this.subscription = this.workLogService.getWorkLogsForUser(
      this.authorEmail,
      this.currentPage,
      10,
      data.dateStr.replace(/-\d+$/, `-${String(data.date).padStart(2, '0')}`),
      data.dateStr.replace(/-\d+$/, `-${String(data.date).padStart(2, '0')}`)
    ).subscribe({
      next: (response: any) => {
        this.workLogData = {
          date: new Date(data.fullDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
          logsRecorded: `${response.meta.total ?? 0} logs recorded`,
          totalLogged: this.calculateTotalTime(response.data),
          sections: this.mapToSections(response.data)
        };



        this.showWorkLogModal = true;
        this.workLogModalConfig = {
          ...this.workLogModalConfig,
          show: true
        };
        this.isLoading = false;
      },
      error: (error) => {
        console.error('🔴 IndividualView: Error loading work logs:', error);
        this.showErrorState('Unable to fetch work logs. Please check your internet connection.');
      }
    });
  }

  private showErrorState(message: string) {
    this.isLoading = false;
    this.workLogData = [];
    this.workLogTableConfig = {
      ...this.workLogTableConfig,
      loading: false,
      data: [],
      emptyMessage: `
      <div class="text-center text-red-600 font-medium">
        ${message}
      </div>
      <div class="text-center mt-2 text-blue-600 cursor-pointer underline"
           (click)="reloadPage()">
        Refresh
      </div>
    `
    };
  }


  mapToSections(apiData: any[]): WorkLogSection[] {
    if (!Array.isArray(apiData)) return [];

    const sectionMap: { [key: string]: WorkLogEntry[] } = {};

    apiData.forEach(item => {
      const sectionKey = item.projectCategory || 'Others';

      if (!sectionMap[sectionKey]) {
        sectionMap[sectionKey] = [];
      }

      sectionMap[sectionKey].push({
        id: item.id ?? crypto.randomUUID(),
        title: item.projectName,
        category: item.workCategory,
        categoryColor: this.getCategoryColor(item.workCategory),
        jiraTicket: item.jiraTicket ?? '',
        type: item.projectCategory,
        description: item.description,
        duration: item.hours ?? 0
      });
    });

    return Object.keys(sectionMap).map(key => ({
      title: key,
      count: sectionMap[key].length,
      entries: sectionMap[key]
    }));
  }


  getCategoryColor(category: string): string {
    switch (category) {
      case 'General Task': return '#4A90E2';
      case 'Development': return '#50C878';
      case 'Bug Fix': return '#E24A4A';
      default: return '#9B9B9B';
    }
  }

  isNumber(value: any): boolean {
    return !isNaN(value) && value !== '-' && value !== null && value !== '';
  }


  calculateTotalTime(entries: any[] | null | undefined): string {
    if (!entries || entries.length === 0) {
      return "0h 0m";
    }

    // `item.hours` comes from WorkLogService and is already in hours.
    const totalHours = entries.reduce((sum, item) => {
      const hours = item?.hours;
      return sum + (typeof hours === "number" ? hours : 0);
    }, 0);

    const totalMinutes = Math.round(totalHours * 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${hours}h ${minutes}m`;
  }
  private setupWorkLogUpdates(): void {
    // Listen to work log changes and refresh data
    this.workLogUpdateService.workLogAdded$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        console.log('🔄 Timesheet: Work log added, refreshing data...');
        this.refreshTimesheetData();
      });

    this.workLogUpdateService.workLogUpdated$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        console.log('🔄 Timesheet: Work log updated, refreshing data...');
        this.refreshTimesheetData();
      });

    this.workLogUpdateService.workLogDeleted$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        console.log('🔄 Timesheet: Work log deleted, refreshing data...');
        this.refreshTimesheetData();
      });

    // Also listen to signal changes as backup
    effect(() => {
      const changeCount = this.workLogUpdateService.workLogChangeCount();
      if (changeCount > 0) {
        console.log('🔄 Timesheet: Detected work log changes, refreshing data...');
        this.refreshTimesheetData();
      }
    });
  }

  private loadUserData(): void {
    const userInfo = this.authTokenService.getUserInfo();
    if (userInfo && userInfo.email) {
      this.email = userInfo.email;
    } else {
      this.hasError = true;
    }
  }

  ngOnChanges() {
    if (this.dateRange) {
      this.loadTimesheetData();
    }
  }

  private loadTimesheetData(): void {
    if (!this.email || !this.dateRange) return;

    this.timesheetService.getTimesheetData(
      this.email,
      this.dateRange.startDate,
      this.dateRange.endDate
    ).subscribe({
      error: () => {
        // Error is handled by service signals and effect
      }
    });
  }

  private refreshTimesheetData(): void {
    if (!this.email || !this.dateRange) return;
    this.timesheetService.refreshTimesheetData(
      this.email,
      this.dateRange.startDate,
      this.dateRange.endDate
    );
  }

  private getDaysInMonth(month: number, year: number): number {
    return new Date(year, month + 1, 0).getDate();
  }

  private isWeekend(date: Date): boolean {
    const day = date.getDay();
    // Friday (5) and Saturday (6) are treated as weekend days.
    return day === 5 || day === 6;
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  private isHoliday(dateStr: string): boolean {
    return this.holidays.includes(dateStr);
  }

  private isOnLeave(dateStr: string): boolean {
    return this.leaveDays.includes(dateStr);
  }

  getCategoryColorClass(category: string): string {
    return getCategoryColor(category);
  }

  getCurrentMonthName(): string {
    return this.monthNames[this.currentMonth];
  }

  private generateDaysForCurrentView(): DayData[] {
    const daysInMonth = this.getDaysInMonth(this.currentMonth, this.currentYear);
    const days: DayData[] = [];
    const endDay = Math.min(this.currentDayStart + this.daysPerPage - 1, daysInMonth);

    for (let day = this.currentDayStart; day <= endDay; day++) {
      const date = new Date(this.currentYear, this.currentMonth, day);
      const dateStr = this.formatDate(date);

      days.push({
        date: day,
        fullDate: date,
        dateStr: dateStr,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        isWeekend: this.isWeekend(date),
        isHoliday: this.isHoliday(dateStr),
        isOnLeave: this.isOnLeave(dateStr)
      });
    }

    return days;
  }

  private updateCurrentView(): void {
    this.currentMonthName = `${this.getCurrentMonthName()} ${this.currentYear}`;
    this.visibleDays = this.generateDaysForCurrentView();
    this.updateDayRangeIndicator();
    this.scheduleScrollbarSync();
  }

  private updateDayRangeIndicator(): void {
    const daysInMonth = this.getDaysInMonth(this.currentMonth, this.currentYear);
    const endDay = Math.min(this.currentDayStart + this.daysPerPage - 1, daysInMonth);
    this.currentDayRange = `${this.currentDayStart}-${endDay}`;

    this.isPrevDaysDisabled = this.currentDayStart <= 1;
    this.isNextDaysDisabled = endDay >= daysInMonth;
  }

  previousDays(): void {
    this.currentDayStart = Math.max(1, this.currentDayStart - this.daysPerPage);
    this.updateCurrentView();
  }

  nextDays(): void {
    const daysInMonth = this.getDaysInMonth(this.currentMonth, this.currentYear);
    if (this.currentDayStart + this.daysPerPage - 1 < daysInMonth) {
      this.currentDayStart += this.daysPerPage;
    }
    this.updateCurrentView();
  }

  getHourValue(projectId: any, day: DayData): string {
    if (day.isWeekend || day.isHoliday || day.isOnLeave) {
      return '-';
    }

    if (this.isFutureDate(day.fullDate)) {
      return '';
    }

    const dateKey = `${this.currentYear}-${(this.currentMonth + 1).toString().padStart(2, '0')}-${day.date.toString().padStart(2, '0')}`;

    let hours = this.hoursData[projectId]?.[dateKey];
    if (hours === undefined) {
      hours = this.hoursData[projectId.toString()]?.[dateKey];
    }

    if (hours !== undefined && hours > 0) {
      return hours.toString();
    }
    return '0';
  }

  getDayTotal(day: DayData): string {
    if (day.isWeekend || day.isHoliday || day.isOnLeave) {
      return '-';
    }

    if (this.isFutureDate(day.fullDate)) {
      return '';
    }

    let dayTotal = 0;
    const dateKey = `${this.currentYear}-${(this.currentMonth + 1).toString().padStart(2, '0')}-${day.date.toString().padStart(2, '0')}`;

    this.projects.forEach(project => {
      const hours = this.hoursData[project.id]?.[dateKey];
      if (hours && hours > 0) {
        dayTotal += hours;
      }
    });

    return dayTotal > 0 ? dayTotal.toFixed(1) : '0';
  }

  getDayHeaderBackgroundClass(day: DayData): string {
    if (day.isWeekend) return 'bg-gray-200';
    if (day.isHoliday) return 'bg-blue-100';
    if (day.isOnLeave) return 'bg-orange-100';
    return '';
  }

  getDayCellBackgroundClass(day: DayData): string {
    if (day.isWeekend) return 'bg-gray-50';
    if (day.isHoliday) return 'bg-blue-50';
    if (day.isOnLeave) return 'bg-orange-50';
    return '';
  }

  getDayTotalBackgroundClass(day: DayData): string {
    if (day.isWeekend) return 'bg-gray-200';
    if (day.isHoliday) return 'bg-blue-100';
    if (day.isOnLeave) return 'bg-orange-100';
    return '';
  }

  trackByProjectId(index: number, project: Project): number {
    return project.id;
  }

  trackByDate(index: number, day: DayData): string {
    return day.dateStr;
  }

  onTableScroll(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const maxLeft = Math.max(target.scrollWidth - target.clientWidth, 0);
    this.maxScrollLeft = maxLeft;

    const widthPercent = target.scrollWidth > 0
      ? (target.clientWidth / target.scrollWidth) * 100
      : 100;
    this.scrollThumbWidthPercent = Math.max(20, Math.min(widthPercent, 100));

    const availablePercent = 100 - this.scrollThumbWidthPercent;
    this.scrollThumbLeftPercent = maxLeft > 0
      ? (target.scrollLeft / maxLeft) * availablePercent
      : 0;
  }

  onScrollbarTrackPointerDown(event: MouseEvent): void {
    const track = this.scrollbarTrack?.nativeElement;
    const scrollEl = this.horizontalScroll?.nativeElement;
    if (!track || !scrollEl || this.maxScrollLeft <= 0) return;

    const rect = track.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const thumbWidthPx = rect.width * (this.scrollThumbWidthPercent / 100);
    const centeredThumbLeft = clickX - thumbWidthPx / 2;
    const maxThumbLeftPx = Math.max(rect.width - thumbWidthPx, 0);
    const clampedThumbLeft = Math.min(Math.max(centeredThumbLeft, 0), maxThumbLeftPx);
    const ratio = maxThumbLeftPx > 0 ? clampedThumbLeft / maxThumbLeftPx : 0;

    scrollEl.scrollLeft = ratio * this.maxScrollLeft;
    this.onTableScroll({target: scrollEl} as unknown as Event);
  }

  onScrollbarThumbPointerDown(event: MouseEvent): void {
    if (this.maxScrollLeft <= 0) return;
    this.isScrollbarDragging = true;
    this.dragStartX = event.clientX;
    this.dragStartScrollLeft = this.horizontalScroll?.nativeElement.scrollLeft ?? 0;
    event.preventDefault();
  }

  @HostListener('document:mousemove', ['$event'])
  onDocumentMouseMove(event: MouseEvent): void {
    if (!this.isScrollbarDragging) return;

    const track = this.scrollbarTrack?.nativeElement;
    const scrollEl = this.horizontalScroll?.nativeElement;
    if (!track || !scrollEl || this.maxScrollLeft <= 0) return;

    const deltaX = event.clientX - this.dragStartX;
    const thumbWidthPx = track.clientWidth * (this.scrollThumbWidthPercent / 100);
    const maxThumbTravel = Math.max(track.clientWidth - thumbWidthPx, 1);
    const scrollPerPixel = this.maxScrollLeft / maxThumbTravel;
    const nextScrollLeft = this.dragStartScrollLeft + (deltaX * scrollPerPixel);

    scrollEl.scrollLeft = Math.min(Math.max(nextScrollLeft, 0), this.maxScrollLeft);
    this.onTableScroll({target: scrollEl} as unknown as Event);
  }

  @HostListener('document:mouseup')
  onDocumentMouseUp(): void {
    this.isScrollbarDragging = false;
  }

  private scheduleScrollbarSync(): void {
    requestAnimationFrame(() => {
      const scrollEl = this.horizontalScroll?.nativeElement;
      if (!scrollEl) return;
      this.onTableScroll({target: scrollEl} as unknown as Event);
    });
  }

  getProgressPercentage(): number {
    const daysInMonth = this.getDaysInMonth(this.currentMonth, this.currentYear);
    if (daysInMonth === 0) return 0;
    const endDay = Math.min(this.currentDayStart + this.daysPerPage - 1, daysInMonth);
    return (endDay / daysInMonth) * 100;
  }

  // Manual refresh method
  manualRefresh(): void {
    this.refreshTimesheetData();
  }

  onAddWorkLog(event: any): void {
    console.log('🔵 Sidebar: Work log added event received', event);
    this.showWorkLogModal = false;
    this.workLogModalConfig = {
      ...this.workLogModalConfig,
      show: false
    };

    // Notify all components that a work log was added
    this.workLogUpdateService.notifyWorkLogAdded(event);
  }

  onWorkLogModalClose(): void {
    console.log('🟢 Closing work log modal from sidebar');
    this.showWorkLogModal = false;
    this.workLogModalConfig = {
      ...this.workLogModalConfig,
      show: false
    };
  }
  getHourColorClass(value: string): string {
    if (value === '0' || value === '0.0') return 'text-red-500 font-medium';
    if (value === '-') return 'text-gray-400';
    if (value === '') return 'text-gray-400';
    return 'text-gray-900 font-medium';
  }

  private isFutureDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const current = new Date(date);
    current.setHours(0, 0, 0, 0);

    return current > today;
  }
}
