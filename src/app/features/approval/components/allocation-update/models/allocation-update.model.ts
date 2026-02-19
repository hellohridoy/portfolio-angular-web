export interface AllocationUpdate {
  id: string;
  userName: string | null;
  userImage: string | null;
  date: string | null;
  projectName: string | null;
  fromPercentage: string | null;
  toPercentage: string | null;
  isSelected: boolean;
}

export interface AllocationUpdateResponse {
  id: string;
  userName: string | null;
  userImage: string | null;
  date: string | null;
  projectName: string | null;
  fromPercentage: string | null;
  toPercentage: string | null;
}