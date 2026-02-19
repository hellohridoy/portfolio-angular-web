export interface ApiResponse<T> {
  data: T[];
  links?: PaginationLinks;
  meta?: PaginationMeta;
}

export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  links: PaginationMetaLink[];
  path: string;
  per_page: number;
  to: number;
  total: number;
}

export interface PaginationMetaLink {
  url: string | null;
  label: string;
  page: number | null;
  active: boolean;
}

/**
 * One item in the API data array
 */
export interface ResourceAllocationApiData {
  id: number;
  project: {
    id: number;
    name: string;
  };
  email: string;
  employee: {
    id: number;
    name: string;
    email: string;
  };
  from_date: string;
  to_date: string;
  allocation_percentage: number;
  role: string;
  notes: string;
  is_active: boolean;
  allocated_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiProject {
  id: string;
  name: string;
}

export interface ApiProjectDetail {
  id: number;
  name: string;
  jira_project_name?: string;
  jira_project_key?: string;
}

export interface MonthlyAllocation {
  month: number;
  percentage: number;
  is_active: boolean;
}

export interface YearlyAllocationPayload {
  year: number;
  employee_email: string;
  project_id: number;
  role: string;
  notes: string;
  monthly_allocations: MonthlyAllocation[];
}

export interface SaveAllocationPayload {
  project_id: number;
  employee_email: string;
  start_date: string;
  end_date: string;
  allocation_percentage: number;
  role: string;
  notes: string;
  is_active: boolean;
}

export interface AllocationChange {
  employeeId: string;
  employeeEmail: string;
  projectId: number;
  month: number;
  year: number;
  allocationPercentage: number;
  role: string;
}
