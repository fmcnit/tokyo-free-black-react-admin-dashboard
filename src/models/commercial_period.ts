export type CommercialPeriod = {
  id: number;
  enterprise: number;
  name: string;
  start_date: string;
  end_date: string;
  created_at: string;
};

export type ApiGetCommercialPeriods = {
  commercial_periods: CommercialPeriod[];
};
