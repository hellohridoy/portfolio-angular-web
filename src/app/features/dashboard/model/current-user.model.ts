export interface CurrentUser {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  pin: string;
  reporting_to_pin: string | null;
  designation_name: string;
  department_name: string;
  unit_name: string;
  active: boolean;
  reportees: CurrentUser[];
}



export interface CurrentUserProfile {
  user: CurrentUser;
  hasReportees: boolean;
  reporteesCount: number;
  canAccessTeamView: boolean;
}
