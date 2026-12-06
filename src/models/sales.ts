import { EmployeeDetail } from "./employee";

export type Sales = {
  id: number;
  client: string;
  date_sale: string;
  type_sale: string;
  amount_installation: number;
  employee_id: EmployeeDetail["id"];
};

export type SaleDetail = {
  id: number;
  client: string;
  direct_commission: number;
  date_sale: string;
  type_sale: string;
  amount_installation: number;
  employee_id: EmployeeDetail;
};

export type ApiGetSales = {
    sales: Sales[]

}

export type ApiGetOneSale = {
    sale: SaleDetail

}