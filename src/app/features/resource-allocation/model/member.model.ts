import {Project} from "./project.model";

export interface Member {
  id: number;
  name: string;
  employeeId: string;
  employeeEmail: string;
  role: string;
  avatarUrl: string;
  expanded: boolean;
  allocations: number[];
  projects: Project[];
}
