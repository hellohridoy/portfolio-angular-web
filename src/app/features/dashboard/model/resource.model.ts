import {Employee} from "./employee.model";

export class Resource {
  constructor(
    public id: string,
    public name: string,
    public role: string,
    public allocation: number | null,
    public assignedProject: string | null,
    public logged: string | null,
    public planned: string | null,
    public utilization: number | null,
    public level: number,
    public hasChildren: boolean,
    public expanded: boolean,
    public parentId?: string,
    public badge?: string,
    public children: Resource[] = [],
    public email?: string | null,
    public pin?: string | null
  ) {}

  public static calculateAllocation(employee: Employee): number | null {
    return null;
  }

  public static getAssignedProjects(employee: Employee): string | null {
    return null;
  }

  public static getLogged(employee: Employee): string | null {
    return null;
  }

  public static getPlanned(employee: Employee): string | null {
    return null;
  }

  public static calculateUtilization(employee: Employee): number | null {
    return null;
  }

  public static flatten(resources: Resource[]): Resource[] {
    const result: Resource[] = [];
    const recurse = (r: Resource) => {
      result.push(r);
      if (r.children?.length) r.children.forEach(recurse);
    };
    resources.forEach(recurse);
    return result;
  }
}
