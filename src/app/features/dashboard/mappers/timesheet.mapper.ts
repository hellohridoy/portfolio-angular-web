import {
  TimesheetResponse,
  TransformedTimesheetData,
  HoursData,
  TimesheetDayEntry,
  Project
} from "../model/dashboard.model";
import { Mapper } from "../../../mappers/mapper";
import { globalMatcher} from "../../../shared/utils/global-matcher.util";
import { ProjectCategory, ProjectClient } from "../../../shared/enums/dashboard.enum";
import {CATEGORY_RULES, CLIENT_RULES} from "../rules/dashboard.rules";

export const timesheetMapper = new Mapper<TimesheetResponse, TransformedTimesheetData>({
  fromApi: (response: TimesheetResponse): TransformedTimesheetData => {
    const transformedHoursData: HoursData = {};
    const projectsMap = new Map<number, Project>();
    const dateEntriesArray: TimesheetDayEntry[] = [];

    // Convert the indexed object to an array of entries
    const dataArray: TimesheetDayEntry[] = response.data
      ? Object.values(response.data)
      : [];

    // Process each day entry
    dataArray.forEach((entry: TimesheetDayEntry) => {
      const projectId = entry.project?.id;
      const projectName = entry.project?.name;
      const totalHours = entry.time?.hours || 0;
      const workDate = entry.date;

      // Only process entries with valid project, hours > 0, and date
      if (projectId && projectId !== 0 && totalHours > 0 && workDate) {
        // Add to date entries array
        dateEntriesArray.push(entry);

        // Build hours data structure
        if (!transformedHoursData[projectId]) {
          transformedHoursData[projectId] = {};
        }
        transformedHoursData[projectId][workDate] = totalHours;

        // Build projects map (avoid duplicates)
        if (!projectsMap.has(projectId) && projectName) {
          projectsMap.set(projectId, {
            id: projectId,
            name: projectName,
            category: globalMatcher<ProjectCategory>(
              projectName,
              CATEGORY_RULES,
              ProjectCategory.DEVELOPMENT
            ),
            client: globalMatcher<ProjectClient>(
              projectName,
              CLIENT_RULES,
              ProjectClient.INTERNAL
            )
          });
        }
      }
    });

    // Sort date entries by date
    dateEntriesArray.sort((a, b) =>
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return {
      projects: Array.from(projectsMap.values()),
      hoursData: transformedHoursData,
      summary: response.summary,
      dateEntries: dateEntriesArray,
      meta: response.meta
    };
  },

  toApi: (domain: TransformedTimesheetData): TimesheetResponse => ({
    data: {},
    summary: domain.summary,
    meta: domain.meta || {
      email: '',
      from_date: '',
      to_date: '',
      generated_at: new Date().toISOString()
    }
  })
});
