export type EmployeeMultiplier = {
  id: number;
  employee: number;
  rule: number;
  commercial_period: number;
  multiplier: string;
  achieved_at: string;
};

export type ApiGetEmployeeMultipliers = {
  employee_multipliers: EmployeeMultiplier[];
};
