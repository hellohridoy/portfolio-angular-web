export interface ResourceAssignment {
  id: string;
  userName: string | null;
  userImage: string | null;
  date: string | null;
  projectName: string | null;
  fromProject: string | null;
  assignmentType: 'Full-time Assignment' | 'Part-time Assignment' | 'Temporary Assignment' | 'Permanent Assignment' | null;
  isSelected: boolean;
}

export enum AssignmentType {
  FULL_TIME = 'Full-time Assignment',
  PART_TIME = 'Part-time Assignment',
  TEMPORARY = 'Temporary Assignment',
  PERMANENT = 'Permanent Assignment'
}

export interface ResourceAssignmentResponse {
  id: string;
  userName: string | null;
  userImage: string | null;
  date: string | null;
  projectName: string | null;
  fromProject: string | null;
  assignmentType: AssignmentType | null;
}