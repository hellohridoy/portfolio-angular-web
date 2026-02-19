

export interface EmployeeHierarchy {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  pin: string;
  reporting_to_pin: string;
  designation_name: string;
  department_name: string;
  unit_name: string;
  active: boolean;
  reportees: EmployeeHierarchy[];
}

export class Employee {
  constructor(
    public id: number,
    public fullName: string,
    public email: string,
    public phone: string,
    public pin: string,
    public reportingToPin: string,
    public designationName: string,
    public departmentName: string,
    public unitName: string,
    public active: boolean,
    public reportees: Employee[] = []
  ) {}
}
