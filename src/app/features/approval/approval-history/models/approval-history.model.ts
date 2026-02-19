export interface ApprovalHistoryItem {
  id: string;
  userName: string | null;
  userImage: string | null;
  date: string | null;
  projectName: string | null;
  fromPercentage: string | null;
  toPercentage: string | null;
  status: ApprovalStatus;
  type: 'allocation' | 'resource_assignment';
  assignmentType?: string | null; // For resource assignments
  fromProject?: string | null; // For resource assignments
}

export enum ApprovalStatus {
  ACCEPTED = 'Accepted',
  REJECTED = 'Rejected'
}

export interface ApprovalHistoryResponse {
  id: string;
  userName: string | null;
  userImage: string | null;
  date: string | null;
  projectName: string | null;
  fromPercentage: string | null;
  toPercentage: string | null;
  status: ApprovalStatus;
  type: 'allocation' | 'resource_assignment';
  assignmentType?: string | null;
  fromProject?: string | null;
}

export interface ApprovalHistoryFilters {
  status: ApprovalStatus | null;
  date: string | null;
}
