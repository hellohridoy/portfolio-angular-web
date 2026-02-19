import { Component, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { DatePipe, NgClass } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { getCategoryColor } from "../../../shared/constants/category.constants";
import { Day, Member, Project } from "../model/work-logs.model";
import { WorkLogService } from "../service/work-logs.service";
import { TitleWithButtonService } from "../../../shared/services/title-with-button.service";
import { CurrentUserService } from "../../dashboard/services/current-user.service";
import { WorkLogsBaseComponent } from '../work-logs-base.component';

@Component({
  selector: 'app-work-logs-team-view',
  standalone: true,
  templateUrl: './work-logs-team-view.component.html',
  styleUrls: ['./work-logs-team-view.component.scss'],
  imports: [DatePipe, NgClass, FormsModule]
})
export class WorkLogsTeamViewComponent extends WorkLogsBaseComponent implements OnInit, OnChanges {
  visibleDays: Day[] = [];
  members: Member[] = [];
  holidays: Date[] = [];
  searchTerm: string = '';

  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();

  daysPerPage: number = 30;
  hasNoData = false;

  constructor(
    workLogService: WorkLogService,
    currentUserService: CurrentUserService,
    titleWithButtonService: TitleWithButtonService
  ) {
    super(workLogService, titleWithButtonService, currentUserService);
  }

  override ngOnInit() {
    // Use synchronous user data if available
    const currentUser = this.currentUserService.getCurrentUser();

    if (!currentUser) {
      console.error('Current user not available');
      return;
    }

    this.pin = currentUser.pin;
    this.authorEmail = currentUser.email;

    if (!this.pin) {
      console.error('User PIN not available');
      return;
    }

    console.log('Team view - User PIN:', this.pin);

    this.updateTitleConfig();
    this.initializeDays();
    this.loadData();
  }

  // Add ngOnChanges to handle workLogAddedTrigger changes
  override ngOnChanges(changes: SimpleChanges) {
    console.log('🟠 TeamView: ngOnChanges triggered', changes);

    if (changes['workLogAddedTrigger'] &&
      changes['workLogAddedTrigger'].currentValue > 0 &&
      !changes['workLogAddedTrigger'].firstChange) {
      console.log('🟠 TeamView: Work log added, refreshing team data...');
      this.loadTeamWorkLogs();
    }
  }

  protected override onUserLoaded(): void {
    // Not needed for team view since we use synchronous user data
  }

  protected override handleUserLoadError(error: any): void {
    console.error('Error loading user profile:', error);
  }

  protected override loadData(): void {
    this.loadTeamWorkLogs();
  }

  protected override updateTitleConfig(): void {
    const subTitleValue = this.formatMonthYear(new Date(this.currentYear, this.currentMonth));

    this.titleWithButtonService.setConfig({
      title: 'Team Worklog History',
      subtitle: 'Month',
      subTitleValue: subTitleValue,
      actions: [
        {
          label: 'Previous',
          onClick: () => this.onPrevious(),
          icon: 'assets/svg/back.svg',
          disabled: false
        },
        {
          label: 'Next',
          onClick: () => this.onNext(),
          icon: 'assets/svg/next.svg',
          disabled: this.isCurrentMonth(this.currentMonth, this.currentYear)
        }
      ]
    });
  }

  onPrevious() {
    const newDate = this.navigateToPreviousMonth(this.currentMonth, this.currentYear);
    this.currentMonth = newDate.month;
    this.currentYear = newDate.year;
    this.currentDate = new Date(this.currentYear, this.currentMonth, 1);

    this.updateTitleConfig();
    this.initializeDays();
    this.loadTeamWorkLogs();
  }

  onNext() {
    if (!this.isCurrentMonth(this.currentMonth, this.currentYear)) {
      const newDate = this.navigateToNextMonth(this.currentMonth, this.currentYear);
      this.currentMonth = newDate.month;
      this.currentYear = newDate.year;
      this.currentDate = new Date(this.currentYear, this.currentMonth, 1);

      this.updateTitleConfig();
      this.initializeDays();
      this.loadTeamWorkLogs();
    }
  }

  private initializeDays() {
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    this.visibleDays = [];

    for (let i = 1; i <= daysInMonth; i++) {
      this.visibleDays.push({
        date: new Date(this.currentYear, this.currentMonth, i)
      });
    }

    this.currentPage = 0;
  }

  private loadTeamWorkLogs() {
    if (!this.pin) {
      console.error('User PIN not available');
      return;
    }

    this.isLoading = true;
    this.hasNoData = false;

    const fromDate = this.getStartOfMonth(this.currentYear, this.currentMonth);
    const toDate = this.getEndOfMonth(this.currentYear, this.currentMonth);

    console.log('🟠 TeamView: Loading team work logs:', { fromDate, toDate, pin: this.pin });

    this.subscription = this.workLogService.getWorkLogsForTeam(
      this.authorEmail,
      this.pin,
      1,
      100,
      fromDate,
      toDate
    ).subscribe({
      next: (response) => {
        console.log('🟠 TeamView: Team work logs response received');

        if (!response.data || response.data.length === 0) {
          this.members = [];
          this.hasNoData = true;
        } else {
          this.processTeamData(response.data);
          this.hasNoData = this.members.length === 0;
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('🔴 TeamView: Error loading team work logs:', error);
        this.members = [];
        this.hasNoData = true;
        this.isLoading = false;
      }
    });
  }

  private processTeamData(workLogs: any[]) {
    const memberMap = new Map<string, any>();

    workLogs.forEach(log => {
      const authorEmail = log.authorEmail;

      if (!authorEmail) return;

      if (!memberMap.has(authorEmail)) {
        memberMap.set(authorEmail, {
          id: memberMap.size + 1,
          name: log.authorDisplay || authorEmail,
          employeeId: authorEmail.split('@')[0],
          role: 'Team Member',
          avatarUrl: 'assets/images/default-avatar.jpg',
          expanded: false,
          projects: new Map<string, any>()
        });
      }

      const member = memberMap.get(authorEmail);
      const projectName = log.projectName || 'Unassigned Project';

      if (!member.projects.has(projectName)) {
        member.projects.set(projectName, {
          id: member.projects.size + 1,
          name: projectName,
          type: log.projectCategory || 'development',
          workLogs: new Array(this.visibleDays.length).fill(0)
        });
      }

      const project = member.projects.get(projectName);
      const dayIndex = this.visibleDays.findIndex(day =>
        this.isSameDay(day.date, log.date)
      );

      if (dayIndex !== -1) {
        project.workLogs[dayIndex] += log.hours;
      }
    });

    this.members = Array.from(memberMap.values()).map(member => ({
      ...member,
      projects: Array.from(member.projects.values())
    }));

    console.log('🟠 TeamView: Processed team members:', this.members.length);
  }

  toggleMemberExpansion(member: Member) {
    member.expanded = !member.expanded;
  }

  trackByDate( day: Day) {
    return day.date.toDateString();
  }

  isCurrentDay(day: Day): boolean {
    const today = new Date();
    return this.isSameDay(day.date, today);
  }

  isHoliday(date: Date): boolean {
    return this.holidays.some(holiday =>
      holiday.getDate() === date.getDate() &&
      holiday.getMonth() === date.getMonth() &&
      holiday.getFullYear() === date.getFullYear()
    );
  }

  isMemberOnLeave(memberId: number, date: Date): boolean {
    return false;
  }

  getCategoryColorClass(category: string): string {
    return getCategoryColor(category);
  }

  getProjectColorClass(type: string): string {
    const colorMap: { [key: string]: string } = {
      'design': 'bg-pink-500',
      'development': 'bg-green-500',
      'backend': 'bg-blue-500',
      'amc': 'bg-yellow-500',
      'rnd': 'bg-purple-500',
      'support': 'bg-red-500',
      'amc_support': 'bg-orange-500'
    };
    return colorMap[type] || 'bg-gray-400';
  }

  onSearch() {
    if (!this.searchTerm.trim()) {
      this.loadTeamWorkLogs();
      return;
    }

    const searchLower = this.searchTerm.toLowerCase();
    this.members = this.members.filter(member =>
      member.name.toLowerCase().includes(searchLower) ||
      member.employeeId.toLowerCase().includes(searchLower) ||
      member.projects.some((p: Project) => p.name.toLowerCase().includes(searchLower))
    );
  }

  getCurrentPageDays(): Day[] {
    const startIndex = this.currentPage * this.daysPerPage;
    const endIndex = startIndex + this.daysPerPage;
    return this.visibleDays.slice(startIndex, endIndex);
  }

  getCurrentPageStartIndex(): number {
    return this.currentPage * this.daysPerPage;
  }

  getDayHeaderBackgroundClass(day: Day) {
    if (this.isCurrentDay(day)) return 'bg-blue-100';
    if (this.isHoliday(day.date)) return 'bg-blue-300';
    if (this.isWeekend(day.date)) return 'bg-gray-300';
    return 'bg-white';
  }

  getMemberCellBackgroundClass(member: Member, day: Day): string {
    if (this.isMemberOnLeave(member.id, day.date)) return 'bg-orange-300';
    if (this.isCurrentDay(day)) return 'bg-blue-50';
    if (this.isHoliday(day.date)) return 'bg-blue-100';
    if (this.isWeekend(day.date)) return 'bg-gray-100';
    return '';
  }

  getProjectCellBackgroundClass(member: Member, day: Day): string {
    if (this.isMemberOnLeave(member.id, day.date)) return 'bg-orange-200';
    if (this.isCurrentDay(day)) return 'bg-blue-50';
    if (this.isHoliday(day.date)) return 'bg-blue-50';
    if (this.isWeekend(day.date)) return 'bg-gray-50';
    return '';
  }

  getMemberTotalHours(member: Member, dayIndex: number): string {
    if (dayIndex >= this.visibleDays.length) return '';

    const day = this.visibleDays[dayIndex];

    if (this.isMemberOnLeave(member.id, day.date) ||
      this.isHoliday(day.date) ||
      this.isWeekend(day.date)) {
      return '-';
    }

    let total = 0;
    member.projects.forEach((p) => (total += p.workLogs[dayIndex] || 0));
    return total > 0 ? total.toFixed(1) : '';
  }

  getProjectWorkLog(project: Project, member: Member, dayIndex: number): string {
    if (dayIndex >= this.visibleDays.length) return '';

    const day = this.visibleDays[dayIndex];

    if (this.isMemberOnLeave(member.id, day.date) ||
      this.isHoliday(day.date) ||
      this.isWeekend(day.date)) {
      return '-';
    }

    const hours = project.workLogs[dayIndex] || 0;
    return hours > 0 ? hours.toFixed(1) : '';
  }
}
