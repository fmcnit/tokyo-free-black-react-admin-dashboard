import { Group } from "./groups"
import { SaleDetail, Sales } from "./sales"

export type Employee = {
    id: number 
    name: string
    email: string
    registration: string
    date_initial: string
}

export type EmployeeDetail = Employee & { 
    groups: Group[]
    sales: SaleDetail[]

}

export type ApiGetEmployees = {
    employees: Employee[]
}

export type ApiGetOneEmployee = EmployeeDetail

export type EmployeeCampaignRewardDetail = {
  campaign__name: string;
  total_rewards: number;
};

export type ApiGetEmployeeRewardsDetail = {
  total_rewards: number;
  total_rewards_details: EmployeeCampaignRewardDetail[];
  employee_details: EmployeeDetail;
};