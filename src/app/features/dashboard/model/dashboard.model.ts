export interface DashboardHeaderConfig {
  title: string;
  subtitle: string;
  name: string;
  countValue: number;
  format: string;
}

export interface StatisticCardConfig {
  title: string;
  mainText: string;
  icon: string;
  footerLeftValue?: number;
  footerLeftLabel?: string;
  footerRightValue?: number;
  footerRightLabel?: string;
}

export interface ProjectSummaryTableData {
  projectName: string;
  category: string;
  allocation: string;
  logged: number;
  planned: number;
  lastLogged: Date;
}

export interface ProjectInvolvetnentListItem {
  projectName: string;
  category: string;
  teamMember: number;
  logged: number;
  planned: number;
  utilization: string;
}

export interface CapacityDistributionListItem {
  name: string;
  email: string;
  pin: string;
  assignedProject: number;
  allocation: string;
  logged: number | null;
  planned: number;
  loggedPlanned: string;
  utilization: string;
  lastLogged: Date | null;
  action?: any;
}

export interface TeamReportProject {
  project_id: number;
  project_name: string;
  jira_project_name: string;
  category: string;
  team_member_count: number;
  total_logged_hours: number;
  total_logged_seconds: number;
  formatted_time: string;
  utilization: {
    total_available_hours: number;
    utilization_percentage: number;
  };
}

export interface TeamReportSummary {
  team_member_count: number;
  active_projects_count: number;
  total_hours_logged: number;
  total_seconds_logged: number;
  average_utilization: number;
  formatted_total_time: string;
}

export interface TeamReportResponse {
  data: TeamReportProject[];
  summary: TeamReportSummary;
  filters: {
    email: string;
    start_date: string | null;
    end_date: string | null;
  };
  generated_at: string;
}

export interface CapacityDistributionMember {
  name: string;
  email: string;
  pin: string;
  logged_hours: number | null;
  assigned_projects_count: number;
  allocation_percentage: number;
  logged_planned_percentage: number;
  utilization_percentage: number;
  last_logged: string | null;
  action?: any;
}

export interface CapacityDistributionResponse {
  data: CapacityDistributionMember[];
  summary: {
    total_team_members: number;
    total_assigned_projects: number;
    average_allocation_percentage: number;
    average_utilization_percentage: number;
  };
  filters: {
    email: string;
    start_date: string | null;
    end_date: string | null;
  };
  generated_at: string;
}

export interface DashboardSummaryStats {
  allocationPercentage: number;
  averageHoursPerProject: number;
  plannedHours: number;
  totalHours: number;
  totalProjects: number;
  totalWorklogs: number;
  utilizationRate: number;
}

// Updated Timesheet Interfaces to match new API response
export interface TimesheetDayEntry {
  date: string;
  project: {
    id: number;
    name: string;
  };
  time: {
    seconds: number;
    hours: number;
    minutes: number;
    formatted: string;
  };
  sources: string[];
}

export interface TimesheetSummary {
  total_seconds: number;
  total_hours: number;
  total_minutes: number;
  total_days_worked: number;
  total_projects: number;
  average_hours_per_day: number;
}

export interface TimesheetMeta {
  email: string;
  from_date: string;
  to_date: string;
  generated_at: string;
}

export interface TimesheetResponse {
  data: { [key: string]: TimesheetDayEntry };
  summary: TimesheetSummary;
  meta: TimesheetMeta;
}

export interface Project {
  id: number;
  name: string;
  category: string;
  client: string;
}

export interface HoursData {
  [projectId: number]: {
    [date: string]: number;
  };
}

export interface TransformedTimesheetData {
  projects: Project[];
  hoursData: HoursData;
  summary: TimesheetSummary;
  dateEntries: TimesheetDayEntry[];
  meta: TimesheetMeta;
}
