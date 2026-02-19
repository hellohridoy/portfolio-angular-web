import {Employee, EmployeeHierarchy} from "../model/employee.model";
import {Mapper} from "../../../mappers/mapper";

export const employeeMapper = new Mapper<EmployeeHierarchy, Employee>({
  fromApi: (api: EmployeeHierarchy): Employee => {
    return new Employee(
        api.id,
        api.full_name,
        api.email,
        api.phone,
        api.pin,
        api.reporting_to_pin,
        api.designation_name,
        api.department_name,
        api.unit_name,
        api.active,
        api.reportees ? api.reportees.map(r => employeeMapper.fromApi(r)) : []
    );
  },

  toApi: (emp: Employee): EmployeeHierarchy => ({
    id: emp.id,
    full_name: emp.fullName,
    email: emp.email,
    phone: emp.phone,
    pin: emp.pin,
    reporting_to_pin: emp.reportingToPin,
    designation_name: emp.designationName,
    department_name: emp.departmentName,
    unit_name: emp.unitName,
    active: emp.active,
    reportees: emp.reportees?.map(r => employeeMapper.toApi(r)) ?? []
  })
});
