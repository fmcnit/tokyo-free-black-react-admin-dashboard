export type SaleStatus = 'finished' | 'cancelled';
export type SaleType = 'RP' | 'RE';

export type Sales = {
  id: number;
  contract: string;
  client: string;
  sale_amount: number;
  commission_amount: number;
  date_sale: string;
  type_sale: SaleType;
  amount_installation: number;
  employee_id: number;
  employee_registration: string;
  status: SaleStatus;
};

export type SaleDetail = Sales;


export type ApiGetSales = {
  sales: Sales[];
};

export type ApiGetOneSale = {
  sale: SaleDetail;
};
