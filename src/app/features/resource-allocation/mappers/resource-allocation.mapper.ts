import { Mapper } from '../../../mappers/mapper';
import {
  ApiResponse,
  ResourceAllocationApiData
} from '../model/resource-allocation-api.model';
import { Project } from '../model/project.model';
import { Member } from '../model/member.model';

export interface ResourceAllocationTransformed {
  projects: Project[];
  members: Member[];
}

export const resourceAllocationMapper = new Mapper<
  ApiResponse<ResourceAllocationApiData>,
  ResourceAllocationTransformed
>({
  fromApi: (apiResponse: ApiResponse<ResourceAllocationApiData>): ResourceAllocationTransformed => {
    if (!apiResponse.data || apiResponse.data.length === 0) {
      return { projects: [], members: [] };
    }

    const groupedByProject = new Map<number, Project>();
    const groupedByMember = new Map<number, Member>();

    for (const item of apiResponse.data) {
      const projectId = Number(item.project?.id);
      const memberId = Number(item.employee?.id);
      const allocationPercent = item.allocation_percentage || 0;

      if (!groupedByProject.has(projectId)) {
        groupedByProject.set(projectId, {
          id: projectId,
          name: item.project?.name || 'Unnamed Project',
          allocations: Array(12).fill(0)
        });
      }

      const project = groupedByProject.get(projectId)!;
      const from = new Date(item.from_date);
      const to = new Date(item.to_date);

      for (let m = 0; m < 12; m++) {
        const monthStart = new Date(new Date().getFullYear(), m, 1);
        const monthEnd = new Date(new Date().getFullYear(), m + 1, 0);
        if (from <= monthEnd && to >= monthStart) {
          project.allocations[m] = allocationPercent;
        }
      }

      // --- MEMBER MAPPING ---
      if (!groupedByMember.has(memberId)) {
        groupedByMember.set(memberId, {
          id: memberId,
          name: item.employee?.name || 'Unknown',
          employeeId: String(memberId),
          employeeEmail: item.employee?.email || item.email || '',
          role: item.role || '',
          avatarUrl: 'assets/images/default-avatar.jpg',
          expanded: false,
          allocations: Array(12).fill(0),
          projects: []
        });
      }

      const member = groupedByMember.get(memberId)!;

      const memberProject = {
        id: projectId,
        name: item.project?.name || 'Unnamed Project',
        allocations: Array(12).fill(0)
      };

      for (let m = 0; m < 12; m++) {
        const monthStart = new Date(new Date().getFullYear(), m, 1);
        const monthEnd = new Date(new Date().getFullYear(), m + 1, 0);
        if (from <= monthEnd && to >= monthStart) {
          member.allocations[m] = allocationPercent;
          memberProject.allocations[m] = allocationPercent;
        }
      }

      member.projects.push(memberProject);
    }

    return {
      projects: Array.from(groupedByProject.values()),
      members: Array.from(groupedByMember.values())
    };
  },

  toApi: (domain: ResourceAllocationTransformed): ApiResponse<ResourceAllocationApiData> => ({
    data: [],

  })
});
