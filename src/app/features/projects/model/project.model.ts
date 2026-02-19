export interface ProjectApiResponse {
  data: Project[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

export interface Project {
  id: number;
  name: string;
  client: string | null;
  jira_project_id: string;
  jira_project_key: string;
  jira_project_name: string;
  jira_self: string;
  jira_status: string;
  lead_id: string;
  lead_displayname: string;
  lead_active_status: boolean;
  created_at: string;
  updated_at: string;
}

export interface PaginationLinks {
  first: string;
  last: string;
  prev: string | null;
  next: string | null;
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
  url: string | null;
  label: string;
  page: number | null;
  active: boolean;
}

// Display Models for Tables
export interface ActiveProjectListItem {
  id: number;
  projectName: string;
  client: string;
  category: string;
  manager: string;
  timeline: string;
  budget: string;
  contracts: string;
}

export interface ArchiveProjectListItem {
  id: number;
  projectName: string;
  client: string;
  category: string;
  manager: string;
  timeline: string;
  budget: string;
  progress: string;
}

export interface CrmProjectListItem {
  id: number;
  opportunity: string;
  assignee: string;
  customerName: string;
  captureManager: string;
  tcv: string;
  pipelineStatus: string;
  pwin: string;
  engagementLevel: string;
  estStartDate: string;
}

export enum ProjectCategory {
  DEVELOPMENT = 'Development',
  AMC = 'AMC',
  SUPPORT = 'Support',
  INFRASTRUCTURE = 'Infrastructure',
  RECRUITMENT = 'Recruitment',
  ADMIN = 'Admin',
  OTHER = 'Other'
}

export enum ProjectStatus {
  ACTIVE = 'active',
  ARCHIVED = 'archived',
  LEAD = 'lead'
}
