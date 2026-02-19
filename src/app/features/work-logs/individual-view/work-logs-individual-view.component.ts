import { Component, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { WorkLogsBaseComponent } from "../work-logs-base.component";
import { DataTableComponent } from "../../../shared/components/data-table/data-table.component";
import { TableColumn, TableConfiguration } from "../../../shared/models/table-config.model";
import { WorkLogItem } from "../model/work-logs.model";
import { TitleWithButtonService } from "../../../shared/services/title-with-button.service";
import { WorkLogService } from "../service/work-logs.service";
import { CurrentUserService } from "../../dashboard/services/current-user.service";

@Component({
  selector: 'app-work-logs-individual-view',
  imports: [DataTableComponent],
  templateUrl: './work-logs-individual-view.component.html',
  standalone: true,
  styleUrl: './work-logs-individual-view.component.scss'
})
export class WorkLogsIndividualViewComponent extends WorkLogsBaseComponent implements OnInit, OnChanges {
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

  workLogData: WorkLogItem[] = [];
  totalPages = 1;

  workLogColumns: TableColumn[] = [
    {
      name: 'projectName',
      label: 'Project Name',
      cellClass: 'text-[#4338CA] font-bold text-sm pl-5',
      headerClass: 'font-bold text-sm pl-5'
    },
    {
      name: 'workCategory',
      label: 'Work Category/Jira',
      type: 'pill',
      cellClass: 'font-bold text-sm text-left',
      statusClass: (value: string) => {
        if (value && value.includes('-')) return 'status-jira';
        return 'status-workCategory';
      }
    },
    {
      name: 'date',
      label: 'Date',
      type: 'date',
      format: 'dd.MM.yyyy',
      cellClass: 'font-medium text-sm text-left',
      headerClass: 'text-left'
    },
    {
      name: 'projectCategory',
      label: 'Project Category',
      type: 'pill',
      cellClass: 'font-medium text-sm text-left',
      headerClass: 'text-left'
    },
    {
      name: 'description',
      label: 'Work Description',
      cellClass: 'font-medium text-sm text-left'
    },
    {
      name: 'hours',
      label: 'Hours',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
  ];

  constructor(
    workLogService: WorkLogService,
    titleWithButtonService: TitleWithButtonService,
    currentUserService: CurrentUserService
  ) {
    super(workLogService, titleWithButtonService, currentUserService);
  }

  override ngOnInit() {
    const dateRange = this.getCurrentMonthRange();
    this.currentStartDate = dateRange.startDate;
    this.currentEndDate = dateRange.endDate;
    this.updateDateRangeLabel(new Date(this.currentStartDate));

    super.ngOnInit();
  }

  // Add ngOnChanges to handle workLogAddedTrigger changes
  override ngOnChanges(changes: SimpleChanges) {
    console.log('🟠 IndividualView: ngOnChanges triggered', changes);

    if (changes['workLogAddedTrigger'] &&
      changes['workLogAddedTrigger'].currentValue > 0 &&
      !changes['workLogAddedTrigger'].firstChange) {
      console.log('🟠 IndividualView: Work log added, refreshing individual data...');
      this.loadWorkLogs();
    }
  }

  protected override onUserLoaded(): void {
    console.log('Individual View - User Email:', this.authorEmail);

    this.initializeEmptyTableConfig();
    this.updateTitleConfig();
    this.loadData();
  }

  protected override handleUserLoadError(error: any): void {
    console.error('Error loading user profile:', error);
    this.showErrorState('Unable to load user information.');
  }

  protected override loadData(): void {
    this.loadWorkLogs();
  }

  protected override updateTitleConfig(): void {
    const isAtToday = this.currentEndDate >= new Date().toISOString().split('T')[0];

    this.titleWithButtonService.setConfig({
      title: 'My Worklog History',
      subtitle: 'Month',
      subTitleValue: this.dateRangeLabel,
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
          disabled: isAtToday
        }
      ]
    });
  }

  private initializeEmptyTableConfig() {
    this.workLogTableConfig = {
      columns: this.workLogColumns,
      data: [],
      actionsAlign: 'center',
      rowClickable: false,
      actions: [],
      loading: false,
      emptyMessage: 'No data found',
      actionHeaderClass: 'mr-5',
      isPagination: true,
    };
  }

  private loadWorkLogs() {
    if (!this.authorEmail) {
      console.error('Author email not available');
      this.showErrorState('Unable to load user information.');
      return;
    }

    this.isLoading = true;
    this.workLogTableConfig.loading = true;

    console.log('🟠 IndividualView: Loading work logs for:', this.authorEmail);

    this.subscription = this.workLogService.getWorkLogsForUser(
      this.authorEmail,
      this.currentPage,
      10,
      this.currentStartDate,
      this.currentEndDate
    ).subscribe({
      next: (response) => {
        console.log('🟠 IndividualView: Work logs response received, count:', response.data?.length || 0);

        this.workLogData = response.data || [];

        if (response.meta) {
          this.totalPages = response.meta.last_page || 1;
        }

        this.setTableConfig();
        this.isLoading = false;
        this.workLogTableConfig.loading = false;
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

  onPrevious() {
    const current = new Date(this.currentStartDate);
    const prevMonth = new Date(current.getFullYear(), current.getMonth() - 1, 1);
    const endPrevMonth = new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 0);

    this.currentStartDate = this.formatDate(prevMonth);
    this.currentEndDate = this.formatDate(endPrevMonth);

    this.updateDateRangeLabel(prevMonth);
    this.updateTitleConfig();
    this.loadWorkLogs();
  }

  onNext() {
    const current = new Date(this.currentStartDate);
    const nextMonth = new Date(current.getFullYear(), current.getMonth() + 1, 1);
    const endNextMonth = new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0);

    const today = new Date();
    const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);

    if (nextMonth > currentMonthStart) {
      return;
    }

    this.currentStartDate = this.formatDate(nextMonth);
    this.currentEndDate = this.formatDate(endNextMonth);

    this.updateDateRangeLabel(nextMonth);
    this.updateTitleConfig();
    this.loadWorkLogs();
  }

  private setTableConfig(): void {
    this.workLogTableConfig = {
      columns: this.workLogColumns,
      data: this.workLogData,
      actionsAlign: 'center',
      rowClickable: false,
      actions: [],
      loading: false,
      emptyMessage: this.workLogData.length === 0 ? 'No data found' : '',
      actionHeaderClass: 'mr-5',
      isPagination: true,
    };
  }

  // Add reload method for error state
  reloadPage() {
    this.loadWorkLogs();
  }
}
