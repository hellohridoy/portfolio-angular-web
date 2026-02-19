import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  CapacityDistributionListItem,
  DashboardHeaderConfig,
  ProjectInvolvetnentListItem,
  StatisticCardConfig,
  TeamReportSummary,
  DashboardSummaryStats,
  ProjectSummaryTableData
} from "./model/dashboard.model";
import { DashboardHeaderComponent } from "./components/dashboard-header/dashboard-header.component";
import { StatCardComponent } from "./components/dashboard-statistic-card/dashboard-statistic-card";
import { TableAction, TableColumn, TableConfiguration } from "../../shared/models/table-config.model";
import { DashboardService } from "./services/dashboard.service";
import { DataTableComponent } from "../../shared/components/data-table/data-table.component";
import { TitleComponent } from "../../shared/components/title/title.component";
import { TitleWithButtonComponent } from "../../shared/components/title-with-button/title-with-button.component";
import { TitleWithButtonService } from "../../shared/services/title-with-button.service";
import { svgName } from "../../shared/utils/svg-path.util";
import { MonthlyTimesheetComponent } from "./individual/components/monthly-worksheet/monthly-worksheet.component";
import { ResourceOverviewComponent } from "./team/components/resource-overview/resource-overview.component";
import { ActivatedRoute } from "@angular/router";
import { finalize } from 'rxjs/operators';
import { Subscription, forkJoin } from 'rxjs';
import { AuthTokenService } from "../../core/services/auth-token.service";
import { CurrentUserService } from "./services/current-user.service";
import {DateUtilService} from "../../shared/utils/date-util.service";

@Component({
  selector: 'app-dashboard',
  imports: [
    DashboardHeaderComponent,
    StatCardComponent,
    DataTableComponent,
    TitleComponent,
    TitleWithButtonComponent,
    MonthlyTimesheetComponent,
    ResourceOverviewComponent
  ],
  templateUrl: './dashboard.component.html',
  standalone: true,
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {

  projectSummaryListData: ProjectSummaryTableData[] = [];
  projectInvolvementData: ProjectInvolvetnentListItem[] = [];
  capacityDistributionData: CapacityDistributionListItem[] = [];


  selectedView: 'individual' | 'team' = 'individual';
  showHeader = true;
  isDataLoaded = false;
  hasError = false;
  isLoading = false;
  hasNoData = false;
  totalReportees: number = 0;

  private pin: string = '';
  private authorEmail: string = '';
   userEmail: string = '';
  protected errorMessage: string = '';

  haseReportees: boolean = false;

  teamSummary: TeamReportSummary | null = null;
  dashboardStats: DashboardSummaryStats | null = null;

  currentStartDate: string = '';
  currentEndDate: string = '';
  dateRangeLabel: string = '';
  currentMonth: Date = new Date();

  private dataSubscription?: Subscription;

  activityActions: TableAction[] = [
    {name: 'edit', icon: 'assets/svg/edit.svg', label: 'Edit', type: 'icon'},
  ];

  distributionActions: TableAction[] = [
    {name: 'notification', icon: 'assets/svg/bell.svg', label: 'Notification', type: 'icon'},
  ];

  titleConfig = {title: 'Project-wise Summary'};
  involvementConfig = {title: 'Project Involvement Overview'};
  distributionConfig = {title: 'Capacity Distribution - Team'};

  headerConfig: DashboardHeaderConfig = {
    title: 'Welcome back,',
    subtitle: 'User!',
    name: 'Have a good day! You have been working here for',
    countValue: 0,
    format: 'Days',
  };

  allocationCardConfig: StatisticCardConfig = {
    title: 'Allocation',
    mainText: '-',
    icon: 'assets/svg/user.svg',
    footerLeftValue: 0,
    footerLeftLabel: 'Planned Hours',
    footerRightValue: 0,
    footerRightLabel: 'Projects',
  };

  hoursCardConfig: StatisticCardConfig = {
    title: 'Hours Logged',
    mainText: '- hr',
    icon: 'assets/svg/alarmClock.svg'
  };

  utilizationCardConfig: StatisticCardConfig = {
    title: 'Utilization',
    mainText: '- %',
    icon: 'assets/svg/clock.svg'
  };

  projectSummaryColumns: TableColumn[] = [
    {
      name: 'projectName',
      label: 'Project Name',
      cellClass: 'text-[#4338CA] font-bold text-sm pl-5',
      headerClass: 'font-bold text-sm pl-5'
    },
    {name: 'category', label: 'Project Category', cellClass: 'font-bold text-sm', type: 'pill'},
    {name: 'allocation', label: 'Allocation', cellClass: 'font-medium text-sm text-center', headerClass: 'text-center'},
    {
      name: 'logged',
      label: 'Logged/Planned',
      type: 'custom',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
    {
      name: 'lastLogged',
      label: 'Last Logged',
      type: 'date',
      format: 'dd.MM.yyyy',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
  ];

  projectInvolvetnentColumns: TableColumn[] = [
    {
      name: 'projectName',
      label: 'Project Name',
      cellClass: 'text-[#4338CA] font-bold text-sm pl-5',
      headerClass: 'font-bold text-sm pl-5'
    },
    {name: 'category', label: 'Project Category', cellClass: 'font-bold text-sm', type: 'pill'},
    {
      name: 'teamMember',
      label: 'Team Member',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
    {
      name: 'logged',
      label: 'Logged/Planned',
      type: 'custom',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
    {
      name: 'utilization',
      label: 'Utilization',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
  ];

  capacityDistributionColumns: TableColumn[] = [
    {
      name: 'name',
      label: 'Name',
      cellClass: 'text-[#4338CA] font-bold text-sm pl-5',
      headerClass: 'font-bold text-sm pl-5'
    },
    {
      name: 'assignedProject',
      label: 'Assigned Project',
      cellClass: 'text-sm text-center',
      headerClass: 'font-bold text-center text-sm'
    },
    {name: 'allocation', label: 'Allocation', cellClass: 'font-medium text-sm text-center', headerClass: 'text-center'},
    {
      name: 'loggedPlanned',
      label: 'Logged/Planned',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
    {
      name: 'utilization',
      label: 'Utilization',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
    {
      name: 'lastLogged',
      label: 'Last Logged',
      type: 'date',
      format: 'dd.MM.yyyy',
      cellClass: 'font-medium text-sm text-center',
      headerClass: 'text-center'
    },
  ];

  constructor(
    private dashboardTableService: DashboardService,
    private titleWithButtonService: TitleWithButtonService,
    private route: ActivatedRoute,
    private authTokenService: AuthTokenService,
    private currentUserService: CurrentUserService,
    private dateService: DateUtilService
  ) {
  }

  ngOnInit() {
    this.setCurrentMonth(new Date());

    const userInfo = this.authTokenService.getUserInfo();
    if (userInfo && userInfo.email) {
      this.userEmail = userInfo.email;
      this.authorEmail = userInfo.email;
      this.loadCurrentUser(userInfo.email);
    } else {
      this.hasError = true;
      this.errorMessage = 'User authentication information not found. Please log in again.';
    }
  }




  private loadCurrentUser(userEmail: string) {
    this.currentUserService.loadCurrentUser(undefined, userEmail).subscribe({
      next: (user) => {
        this.userEmail = user.email;
        this.authorEmail = user.email;
        this.pin = user.pin;

        this.haseReportees = this.currentUserService.hasReportees();
        this.totalReportees=this.currentUserService.getTotalReporteesCount();

        this.headerConfig = {
          ...this.headerConfig,
          subtitle: user.full_name
        };

        this.selectedView = 'individual';

        this.route.paramMap.subscribe(params => {
          const hasUserId = params.has('userId');
          this.showHeader = !hasUserId;

          if (hasUserId) {
            this.selectedView = 'individual';
          }
        });

        this.initializeEmptyTableConfigs();
        this.updateTitleWithButtonConfig();
        this.loadDashboardData();
      },
      error: (error) => {
        this.hasError = true;
        this.errorMessage = 'Failed to load user profile. Please try again.';
        this.loadDashboardData();
      }
    });
  }

  ngOnDestroy() {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }

  onHeaderViewChange(view: 'individual' | 'team') {
    if (view === 'team' && !this.haseReportees) {
      return;
    }

    this.selectedView = view;

    if (view === 'team') {
      if (!this.pin) {
        this.hasError = true;
        this.errorMessage = 'Team data unavailable. User PIN not found.';
        return;
      }
      this.loadTeamDataFromAPI();
    } else {
      this.initializeEmptyTableConfigs();
      this.updateTitleWithButtonConfig();
      this.loadDashboardData();
    }
  }

  protected loadDashboardData(): void {
    this.isLoading = true;
    this.hasError = false;
    this.hasNoData = false;

    if (!this.userEmail || !this.authorEmail) {
      this.hasError = true;
      this.errorMessage = 'User information not available';
      this.isLoading = false;
      return;
    }

    const projectSummary$ = this.dashboardTableService.getProjectWiseSummary(
      this.authorEmail,
      this.currentStartDate,
      this.currentEndDate
    );


    this.dataSubscription = forkJoin([projectSummary$]).subscribe({
      next: ([projectResponse]) => {
        this.projectSummaryListData = projectResponse.data;
        this.dashboardStats = this.dashboardTableService.calculateSummaryStats(projectResponse.summary);


        this.updateUIComponents();
        this.isLoading = false;
        this.isDataLoaded = true;
      },
      error: (error) => {
        this.handleDataError();
      }
    });
  }

  private updateUIComponents(): void {

    this.updateStatCardsWithDashboardData();
    this.setTableConfig();
    this.hasNoData =  this.projectSummaryListData.length === 0;
  }

  private handleDataError(): void {
    this.hasError = true;
    this.isLoading = false;
    this.errorMessage = 'Failed to load dashboard data. Please try again.';

    this.projectSummaryListData = [];
    this.dashboardStats = null;


    this.updateStatCardsWithDashboardData();
    this.setTableConfig();

  }

  protected loadTeamDataFromAPI(): void {
    this.isLoading = true;
    this.hasError = false;
    this.ProjectInvolvetnentTableConfig = { ...this.ProjectInvolvetnentTableConfig, loading: true };
    this.CapacityDistributionTableConfig = { ...this.CapacityDistributionTableConfig, loading: true };

    this.projectInvolvementData = [];
    this.capacityDistributionData = [];
    this.teamSummary = null;

    this.dashboardTableService.getProjectInvolvementFromAPI(
      this.pin,
      this.currentStartDate,
      this.currentEndDate
    )
      .pipe(finalize(() => {
        this.ProjectInvolvetnentTableConfig = { ...this.ProjectInvolvetnentTableConfig, loading: false };
      }))
      .subscribe({
        next: (data: ProjectInvolvetnentListItem[]) => {
          this.projectInvolvementData = data;
          this.setTableConfig();
        },
        error: (error: any) => {
          this.hasError = true;
          this.errorMessage = 'Failed to load team data. Please try again.';
          this.ProjectInvolvetnentTableConfig = {
            ...this.ProjectInvolvetnentTableConfig,
            emptyMessage: 'No data found',
            loading: false
          };
        }
      });

    this.loadCapacityDistributionFromAPI();

    this.dashboardTableService.getTeamSummary(
      this.pin,
      this.currentStartDate,
      this.currentEndDate
    )
      .subscribe({
        next: (summary: TeamReportSummary) => {
          this.teamSummary = summary;
          this.updateStatCardsWithAPIData(summary);
          this.isLoading = false;
        },
        error: (error: any) => {
          this.isLoading = false;
          this.hasError = true;
          this.errorMessage = 'Failed to load team summary. Please try again.';
        }
      });
  }

  private loadCapacityDistributionFromAPI(): void {
    this.dashboardTableService.getCapacityDistributionForTable(
      this.pin,
      this.currentStartDate,
      this.currentEndDate
    )
      .pipe(finalize(() => {
        this.CapacityDistributionTableConfig = { ...this.CapacityDistributionTableConfig, loading: false };
      }))
      .subscribe({
        next: (members: CapacityDistributionListItem[]) => {
          this.capacityDistributionData = members;
          this.setTableConfig();
        },
        error: (error: any) => {
          this.CapacityDistributionTableConfig = {
            ...this.CapacityDistributionTableConfig,
            emptyMessage: 'No data found',
            loading: false
          };
        }
      });
  }

  private updateStatCardsWithDashboardData(): void {
    if (this.dashboardStats) {
      this.allocationCardConfig = {
        ...this.allocationCardConfig,
        mainText:`${this.dashboardStats.allocationPercentage} %`,
        footerLeftValue: this.dashboardStats.plannedHours,
        footerLeftLabel: 'Total Hours',
        footerRightValue: this.dashboardStats.totalProjects,
        footerRightLabel: 'Projects',
      };

      this.hoursCardConfig = {
        ...this.hoursCardConfig,
        mainText: `${this.dashboardStats.totalWorklogs} hr`
      };

      this.utilizationCardConfig = {
        ...this.utilizationCardConfig,
        mainText: `${this.dashboardStats.utilizationRate} %`
      };
    }
  }

  private updateStatCardsWithAPIData(summary: TeamReportSummary): void {
    this.allocationCardConfig = {
      ...this.allocationCardConfig,
      mainText: `${summary.average_utilization.toFixed(1)}%`,
      footerLeftValue: Math.round(summary.total_hours_logged),
      footerLeftLabel: 'Total Hours',
      footerRightValue: summary.active_projects_count,
      footerRightLabel: 'Projects',
    };

    this.hoursCardConfig = {
      ...this.hoursCardConfig,
      mainText: summary.formatted_total_time || `${summary.total_hours_logged.toFixed(1)} hr`
    };

    this.utilizationCardConfig = {
      ...this.utilizationCardConfig,
      mainText: `${summary.average_utilization.toFixed(1)}%`
    };
  }

  private setCurrentMonth(date: Date): void {
    const startDate = this.dateService.getMonthStart(date);
    const endDate = this.dateService.getMonthEnd(date);

    this.currentMonth = startDate;
    this.currentStartDate = this.dateService.formatDateToISO(startDate);
    this.currentEndDate = this.dateService.formatDateToISO(endDate);

    this.dateRangeLabel = this.dateService.getMonthLabel(this.currentMonth);
  }

  onPrevious(): void {
    this.setCurrentMonth(this.dateService.getPreviousMonth(this.currentMonth));
    this.updateTitleWithButtonConfig();
    this.selectedView === 'team' ? this.loadTeamDataFromAPI() : this.loadDashboardData();
  }

  onNext(): void {
    const nextMonth = this.dateService.getNextMonth(this.currentMonth);
    if (nextMonth > new Date()) return;

    this.setCurrentMonth(nextMonth);
    this.updateTitleWithButtonConfig();
    this.selectedView === 'team' ? this.loadTeamDataFromAPI() : this.loadDashboardData();
  }


  private updateTitleWithButtonConfig(): void {
    const isCurrentMonth = this.dateService.isCurrentMonth(this.currentMonth);

    this.titleWithButtonService.setConfig({
      title: 'Overview',
      subtitle: 'Month',
      subTitleValue: this.dateRangeLabel,
      actions: [
        {
          label: 'Previous',
          onClick: () => this.onPrevious(),
          icon: svgName('back'),
          disabled: false
        },
        {
          label: 'Next',
          onClick: () => this.onNext(),
          icon: svgName('next'),
          disabled: isCurrentMonth
        }
      ]
    });
  }




  private setTableConfig(): void {
    this.ProjectSummaryTableConfig = {
      columns: this.projectSummaryColumns,
      data: this.projectSummaryListData,
      actionsAlign: 'center',
      rowClickable: false,
      actions: this.activityActions,
      loading: false,
      emptyMessage: this.projectSummaryListData.length === 0 ? 'No project data available' : '',
      actionHeaderClass: 'mr-5'
    };

    this.ProjectInvolvetnentTableConfig = {
      columns: this.projectInvolvetnentColumns,
      data: this.projectInvolvementData,
      actionsAlign: 'center',
      rowClickable: false,
      actions: [],
      loading: false,
      emptyMessage: this.projectInvolvementData.length === 0 ? 'No project involvement data available' : '',
      actionHeaderClass: 'mr-5'
    };

    this.CapacityDistributionTableConfig = {
      columns: this.capacityDistributionColumns,
      data: this.capacityDistributionData,
      actionsAlign: 'center',
      rowClickable: false,
      actions: this.distributionActions,
      loading: false,
      emptyMessage: this.capacityDistributionData.length === 0 ? 'No capacity distribution data available' : '',
      actionHeaderClass: 'mr-5'
    };
  }

  ProjectSummaryTableConfig: TableConfiguration = {
    columns: [],
    data: [],
    actionsAlign: 'center',
    rowClickable: false,
    actions: [],
    loading: false,
    emptyMessage: 'No data found',
    actionHeaderClass: 'mr-5',
    selectable: false
  };

  ProjectInvolvetnentTableConfig: TableConfiguration = {
    columns: [],
    data: [],
    actionsAlign: 'center',
    rowClickable: false,
    actions: [],
    loading: false,
    emptyMessage: 'No data found',
    actionHeaderClass: 'mr-5',
    selectable: false
  };

  CapacityDistributionTableConfig: TableConfiguration = {
    columns: [],
    data: [],
    actionsAlign: 'center',
    rowClickable: false,
    actions: [],
    loading: false,
    emptyMessage: 'No data found',
    actionHeaderClass: 'mr-5',
    selectable: false
  };

  private initializeEmptyTableConfigs(): void {
    this.ProjectSummaryTableConfig = {
      ...this.ProjectSummaryTableConfig,
      columns: this.projectSummaryColumns,
      actions: this.activityActions
    };

    this.ProjectInvolvetnentTableConfig = {
      ...this.ProjectInvolvetnentTableConfig,
      columns: this.projectInvolvetnentColumns,
      actions: []
    };

    this.CapacityDistributionTableConfig = {
      ...this.CapacityDistributionTableConfig,
      columns: this.capacityDistributionColumns,
      actions: this.distributionActions
    };
  }
}
