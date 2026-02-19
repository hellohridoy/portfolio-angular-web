export interface Project {
  id: number;
  name: string;
  category: string; // Changed from union type to string
  client?: string;
}

export interface ProjectConfig {
  id: number;
  name: string;
  category: 'development' | 'amc' | 'rnd' | 'support' | 'amc_support' | undefined;
  color?: string;
  client?: string;
}

export interface DayData {
  date: number;
  fullDate: Date;
  dateStr: string;
  dayName: string;
  isWeekend: boolean;
  isHoliday: boolean;
  isOnLeave: boolean;
}

export interface HoursData {
  [projectId: number]: {
    [dateKey: string]: number;
  };
}
