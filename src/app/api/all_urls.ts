export class AllUrls {
  static readonly V1 = 'v1';
  static readonly V2 = 'v2';

  // Authentication
  public static getLoginUrl(): string {
    return this.V1 + '/login';
  }

  // Current User Profile
  public static getCurrentUserProfileUrl(): string {
    return this.V1 + '/profile';
  }

  // Project Information
  public static getProjectsUrl(): string {
    return this.V1 + '/projects';
  }

  public static getProjectCategoriesUrl(): string {
    return this.V1 + '/project-categories';

  }

  // Work Logs
  public static addWorkLogsUrl(): string {
    return this.V1 + '/worklogs/calculus-logs';
  }

  // Work Log Categories (updated)
  public static getWorkLogCategoriesUrl(): string {
    return this.V1 + '/worklog-category';
  }

  // Dashboard - Team View
  public static getTeamReportProjectUrl(): string {
    return this.V1 + '/report/projects';
  }

  public static getTeamReportProjectWiseMemberListUrl(projectId: number): string {
    return `${this.V1}/report/projects/${projectId}/members`;
  }

  public static getTeamReportCapacityDistributionUrl(): string {
    return `${this.V1}/report/capacity-distribution`;
  }

  // Dashboard - Individual View
  public static getMonthlyTimeSheetListUrl(): string {
    return this.V1 + '/report/timesheet';
  }

  public static getProjectWiseSummaryUrl(): string {
    return this.V1 + '/report/project-wise-summary';
  }

  // Resource Allocation - Individual View
  public static getResourceAllocationsListUrl(): string {
    return this.V1 + '/resource-allocations';
  }

  public static saveResourceAllocationsUrl(): string {
    return this.V1 + '/resource-allocations';
  }

  public static saveResourceAllocationsYearlyUrl(): string {
    return this.V1 + '/resource-allocations/yearly';
  }

  public static getResourceAllocationByIdUrl(allocationId: string): string {
    return `${this.V1}/resource-allocations/${allocationId}`;
  }

  public static createResourceAllocationUrl(): string {
    return this.V1 + '/resource-allocations';
  }

  public static updateResourceAllocationUrl(allocationId: string): string {
    return `${this.V1}/resource-allocations/${allocationId}`;
  }

  public static deleteResourceAllocationUrl(allocationId: string): string {
    return `${this.V1}/resource-allocations/${allocationId}`;
  }

  // Resource Management - Employee Organogram
  public static getEmployeeOrganogramUrl(): string {
    return this.V1 + '/organogram';
  }

  //Work Logs
  public  static getCombinedWorkLogsUrl(): string {
    return this.V1 + `/worklogs/combined-worklogs`;
  }


}
