import { ProjectInvolvetnentListItem, TeamReportProject } from "../model/dashboard.model";
import { Mapper } from "../../../mappers/mapper";

export const projectInvolvementMapper = new Mapper<TeamReportProject[], ProjectInvolvetnentListItem[]>({
  fromApi: (apiProjects: TeamReportProject[]): ProjectInvolvetnentListItem[] => {
    if (!Array.isArray(apiProjects)) return [];

    return apiProjects.map((project: TeamReportProject) => ({
      projectName: project.project_name || 'Unnamed Project',
      category: project.category || 'Uncategorized',
      teamMember: project.team_member_count || 0,
      logged: project.total_logged_hours || 0,
      planned: project.utilization?.total_available_hours || 0,
      utilization: formatUtilization(project.utilization?.utilization_percentage)
    }));
  },

  toApi: (domainProjects: ProjectInvolvetnentListItem[]): TeamReportProject[] =>
    domainProjects.map(p => ({
      project_id: 0, // default placeholder if not used
      project_name: p.projectName,
      jira_project_name: p.projectName,
      category: p.category,
      team_member_count: p.teamMember,
      total_logged_hours: p.logged,
      total_logged_seconds: p.logged * 3600,
      formatted_time: `${p.logged}h`,
      utilization: {
        total_available_hours: p.planned,
        utilization_percentage: parseFloat(p.utilization.replace('%', '')) || 0
      }
    })),
});

function formatUtilization(value?: number): string {
  if (value == null || isNaN(value)) return '0%';
  return `${value.toFixed(2)}%`;
}
