import { ProjectSummaryTableData } from "../model/dashboard.model";
import { Mapper } from "../../../mappers/mapper";

export const projectSummaryMapper = new Mapper<any, ProjectSummaryTableData[]>({
  fromApi: (response: any): ProjectSummaryTableData[] => {
    if (!response || !Array.isArray(response.data)) return [];

    return response.data.map((item: any) => ({
      projectName: item.project_name || 'Unknown Project',
      category: item.category || 'Uncategorized',
      allocation: calculateAllocation(item.total_hours),
      logged: Number(item.total_hours) || 0,
      planned: 160,
      lastLogged: item.last_log_time ? new Date(item.last_log_time) : new Date(),
    }));
  },

  toApi: (domain: ProjectSummaryTableData[]) => ({
    data: domain.map(p => ({
      project_name: p.projectName,
      category: p.category,
      total_hours: p.logged,
      last_log_time: p.lastLogged,
    })),
  }),
});

function calculateAllocation(loggedHours: number): string {
  const plannedHours = 160;
  const percentage = (loggedHours / plannedHours) * 100;
  return `${Math.min(percentage, 100).toFixed(1)}%`;
}
