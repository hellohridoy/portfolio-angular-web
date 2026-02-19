import { WorkLogType } from '../../../../../shared/enumeration/work-log-type.enum';
export interface WorkLogPayload {
  author_id: string;
  author_email: string;
  author_display: string;
  started: string;
  time_spent_minutes: string;
  project_id: string;
  work_category_id: string;
  description: string;
  issue_id: string;
  work_log_type: WorkLogType;
}

export interface WorkLogData {
  date: string;
  logsRecorded: string;
  totalLogged: string;
  sections: WorkLogSection[];
}

export interface WorkLogSection {
  title: string;
  count: number;
  entries: WorkLogEntry[];
}

export interface WorkLogEntry {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  jiraTicket?: string;
  type?: string;
  description: string;
  duration?: number | string;
}



export interface WorkLogCategory {
  id: number;
  name: string;
  description?: string | null;
}
