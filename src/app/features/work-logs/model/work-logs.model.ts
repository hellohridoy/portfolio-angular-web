export interface WorkLogApiResponse {
  data: WorkLogApiItem[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

export interface WorkLogApiItem {
  id: number;
  author_id: string;
  author_email: string;
  author_display: string;
  work_log_id: number | null;
  started: string;
  time_spent: string | null;
  time_spent_minutes: number;
  issue_id: number | null;
  project_resource_mapping_id: number | null;
  work_category_id: number | null;
  work_category_name: string | null;
  approval_id: number | null;
  description: string;
  project_id: string | number;
  project_name: string;
  project_category_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaginationLinks {
  first: string;
  last: string;
  prev: string;
  next: string;
}

export interface PaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  links: MetaLink[];
  path: string;
  per_page: number;
  to: number;
  total: number;
}

export interface MetaLink {
  url: string;
  label: string;
  active: boolean;
}

export interface WorkLogItem {
  projectName?: string;
  projectCategoryName?: string;
  workCategory?: string;
  workCategoryName?: string;
  projectCategory?: string;
  description: string;
  hours: number;
  date: Date;
  issueId?: string;
  authorEmail?: string;
  authorDisplay?: string;
}

export interface Day {
  date: Date;
}

export interface Project {
  id: number;
  name: string;
  type: string;
  workLogs: number[];
}

export interface Member {
  id: number;
  name: string;
  employeeId: string;
  role: string;
  avatarUrl: string;
  expanded?: boolean;
  projects: Project[];
}

export interface LeaveDays {
  memberId: number;
  dates: Date[];
}
