export interface ApiImportSalesExcel {
  total_records: number;
  created: number;
  updated: number;
  ignored: number;
  errors: {
    row: number;
    contract: string | null;
    errors: string[];
  }[];
}
