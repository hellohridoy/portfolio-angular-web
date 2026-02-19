import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TitleWithButtonComponent } from '../../../../shared/components/title-with-button/title-with-button.component';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { TitleComponent } from '../../../../shared/components/title/title.component';
import { TableConfiguration, TableColumn } from '../../../../shared/models/table-config.model';
import { StatCardComponent } from "../../../dashboard/components/dashboard-statistic-card/dashboard-statistic-card";
import { ProjectSummaryTableData, StatisticCardConfig } from "../../../dashboard/model/dashboard.model";
import { TitleWithButtonService } from "../../../../shared/services/title-with-button.service";
import { svgName } from "../../../../shared/utils/svg-path.util";
import { DashboardService } from "../../../dashboard/services/dashboard.service";
import { MonthlyTimesheetComponent } from "../../../dashboard/individual/components/monthly-worksheet/monthly-worksheet.component";
import { CurrentUser } from "../../../dashboard/model/current-user.model";
import { CurrentUserService } from "../../../dashboard/services/current-user.service";
import {DateUtilService} from "../../../../shared/utils/date-util.service";

@Component({
  selector: 'app-individual-profile',
  standalone: true,
  imports: [
    CommonModule,
    TitleWithButtonComponent,
    StatCardComponent,
    DataTableComponent,
    TitleComponent,
    MonthlyTimesheetComponent,
  ],
  templateUrl: './individual-profile.component.html',
  styleUrl: './individual-profile.component.scss'
})
export class IndividualProfileComponent implements OnInit {

  email = '';
  isDataLoaded = false;
  hasError = false;
  errorMessage = '';
  userDetails: CurrentUser | null = null;

  currentStartDate: string = '';
  currentEndDate: string = '';
  dateRangeLabel: string = '';
  currentMonth: Date = new Date();

  projectSummaryListData: ProjectSummaryTableData[] = [];
  dashboardStats: any = null;

  projectSummaryColumns: TableColumn[] = [
    { name: 'projectName', label: 'Project Name', cellClass: 'text-[#4338CA] font-bold text-sm pl-5', headerClass: 'font-bold text-sm pl-5' },
    { name: 'category', label: 'Project Category', cellClass: 'font-bold text-sm', type: 'pill' },
    { name: 'allocation', label: 'Allocation', cellClass: 'font-medium text-sm text-center', headerClass: 'text-center' },
    { name: 'loggedPlanned', label: 'Logged/Planned', type: 'custom', cellClass: 'font-medium text-sm text-center', headerClass: 'text-center' },
    { name: 'lastLogged', label: 'Last Logged', type: 'date', format: 'dd.MM.yyyy', cellClass: 'font-medium text-sm text-center', headerClass: 'text-center' },
  ];

  projectSummaryTableConfig: TableConfiguration = {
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

  allocationCardConfig: StatisticCardConfig = {
    title: 'Allocation',
    mainText: '-',
    icon: 'assets/svg/user.svg',
    footerLeftValue: 0,
    footerLeftLabel: 'Total Hours',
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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private titleWithButtonService: TitleWithButtonService,
    private dashboardService: DashboardService,
    private currentUserService: CurrentUserService,
    private dateUtil: DateUtilService,
  ) {}

  ngOnInit() {
    this.setCurrentMonth(new Date());
    this.route.queryParams.subscribe(params => {
      this.email = params['email'];
      if (this.email) {
        this.loadUserDetails(this.email);
        this.loadIndividualDashboardData(this.email);
      } else {
        this.hasError = true;
        this.errorMessage = 'No email found in route.';
      }
    });

    this.updateTitleWithButtonConfig();
  }



  private loadUserDetails(email: string): void {
    this.currentUserService.fetchIndividualUserByMail(undefined, email).subscribe({
      next: (user: CurrentUser) => this.userDetails = user,
      error: () => { this.userDetails = null; }
    });
  }

  private loadIndividualDashboardData(email: string): void {
    const projectSummary$ = this.dashboardService.getProjectWiseSummary(
      email,
      this.currentStartDate,
      this.currentEndDate
    );

    projectSummary$.subscribe({
      next: (projectResponse) => {
        this.projectSummaryListData = projectResponse.data;
        this.dashboardStats = this.dashboardService.calculateSummaryStats(projectResponse.summary);
        this.updateCards();

        this.projectSummaryTableConfig = {
          ...this.projectSummaryTableConfig,
          columns: this.projectSummaryColumns,
          data: this.projectSummaryListData
        };
        this.isDataLoaded = true;
      },
      error: () => this.hasError = true
    });
  }

  private updateCards() {
    if (!this.dashboardStats) return;

    this.allocationCardConfig = {
      ...this.allocationCardConfig,
      mainText: `${this.dashboardStats.allocationPercentage}%`,
      footerLeftValue: this.dashboardStats.plannedHours,
      footerRightValue: this.dashboardStats.totalProjects,
    };

    this.hoursCardConfig = { ...this.hoursCardConfig, mainText: `${this.dashboardStats.totalWorklogs} hr` };
    this.utilizationCardConfig = { ...this.utilizationCardConfig, mainText: `${this.dashboardStats.utilizationRate}%` };
  }

  private updateTitleWithButtonConfig(): void {
    const today = new Date();
    const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const isCurrentMonth = this.currentMonth.getTime() === currentMonth.getTime();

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


  onPrevious(): void {
    this.setCurrentMonth(this.dateUtil.getPreviousMonth(this.currentMonth));
    this.updateTitleWithButtonConfig();
    this.loadIndividualDashboardData(this.email);
  }

  onNext(): void {
    const nextMonth = this.dateUtil.getNextMonth(this.currentMonth);
    if (nextMonth > new Date()) return;

    this.setCurrentMonth(nextMonth);
    this.updateTitleWithButtonConfig();
    this.loadIndividualDashboardData(this.email);
  }

  private setCurrentMonth(date: Date): void {
    const startDate = this.dateUtil.getMonthStart(date);
    const endDate = this.dateUtil.getMonthEnd(date);

    this.currentMonth = startDate;
    this.currentStartDate = this.dateUtil.formatDateToISO(startDate);
    this.currentEndDate = this.dateUtil.formatDateToISO(endDate);

    this.dateRangeLabel = this.dateUtil.getMonthLabel(this.currentMonth);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
