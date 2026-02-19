// src/app/features/.../mappers/employee.resource.mapper.ts
import { Employee } from "../model/employee.model";
import { Resource } from "../model/resource.model";

export function toResource(
  employee: Employee,
  level = 0,
  parentId?: string
): Resource {
  const allocation = Resource.calculateAllocation(employee);
  const assignedProject = Resource.getAssignedProjects(employee);
  const logged = Resource.getLogged(employee);
  const planned = Resource.getPlanned(employee);
  const utilization = Resource.calculateUtilization(employee);
  const hasChildren = !!employee.reportees?.length;

  const resource = new Resource(
    employee.pin || employee.id.toString(),
    employee.fullName || '-',
    employee.designationName || '-',
    allocation,
    assignedProject,
    logged,
    planned,
    utilization,
    level,
    hasChildren,
    level < 2,
    parentId,
    hasChildren ? employee.reportees.length.toString().padStart(2, '0') : undefined,
    [], // children will be set later
    employee.email ?? null,
    employee.pin ?? null
  );

  if (hasChildren) {
    resource.children = employee.reportees.map(r =>
      toResource(r, level + 1, resource.id)
    );
  }

  return resource;
}
