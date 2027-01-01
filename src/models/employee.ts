import { Group } from "./groups";
import { SaleDetail } from "./sales";

export type Employee = {
  id: number;
  name: string;
  email: string;
  registration: string;
  date_initial: string;
};

export type EmployeeDetail = Employee & {
  groups: Group[];
  sales: SaleDetail[];
};

export type ApiGetEmployees = {
  employees: Employee[];
};

export type ApiGetOneEmployee = EmployeeDetail;