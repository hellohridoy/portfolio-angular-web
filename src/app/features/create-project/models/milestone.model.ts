export interface Milestone {
  id: number;
  title: string;
  status: string;
  percentage: number;
  progress: number;
}

export interface AddMilestone {
  name: string;
  weight?: number;
  startDate: Date | null;
  endDate: Date | null;
  type: 'billable' | 'non-billable';
}
